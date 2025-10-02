import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In, Between } from 'typeorm';
import { Medicine } from '../entities/medicine.entity';
import { Inventory } from '../entities/inventory.entity';
import { User } from '../entities/user.entity';
import { UserRole } from '../enums/user-role.enum';
import { SearchDto } from './dto/search.dto';

@Injectable()
export class SearchService {
  constructor(
    @InjectRepository(Medicine)
    private medicineRepository: Repository<Medicine>,
    @InjectRepository(Inventory)
    private inventoryRepository: Repository<Inventory>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async searchMedicines(searchDto: SearchDto) {
    const {
      query,
      category,
      prescriptionRequired,
      latitude,
      longitude,
      radius = 10, // km
      minStock = 1,
      limit = 20,
      offset = 0,
    } = searchDto;

    // Build medicine query
    let medicineQuery = this.medicineRepository
      .createQueryBuilder('medicine')
      .where('medicine.isActive = :isActive', { isActive: true });

    if (query) {
      medicineQuery = medicineQuery.andWhere(
        '(LOWER(medicine.name) LIKE LOWER(:query) OR LOWER(medicine.genericName) LIKE LOWER(:query) OR LOWER(medicine.brandName) LIKE LOWER(:query))',
        { query: `%${query}%` },
      );
    }

    if (category) {
      medicineQuery = medicineQuery.andWhere('medicine.category = :category', {
        category,
      });
    }

    if (prescriptionRequired !== undefined) {
      medicineQuery = medicineQuery.andWhere(
        'medicine.prescriptionRequired = :prescriptionRequired',
        { prescriptionRequired },
      );
    }

    const medicines = await medicineQuery
      .orderBy('medicine.searchCount', 'DESC')
      .addOrderBy('medicine.name', 'ASC')
      .limit(limit)
      .offset(offset)
      .getMany();

    // Update search count for found medicines
    if (medicines.length > 0) {
      await this.medicineRepository.increment(
        { id: In(medicines.map((m) => m.id)) },
        'searchCount',
        1,
      );
    }

    // If location is provided, find nearby pharmacies/hospitals with stock
    if (latitude && longitude) {
      return this.findNearbyAvailability(medicines, latitude, longitude, radius, minStock);
    }

    return {
      medicines,
      total: medicines.length,
      hasLocation: false,
    };
  }

  private async findNearbyAvailability(
    medicines: Medicine[],
    latitude: number,
    longitude: number,
    radius: number,
    minStock: number,
  ) {
    const medicineIds = medicines.map((m) => m.id);

    // Find pharmacies and hospitals within radius
    const nearbyUsers = await this.userRepository
      .createQueryBuilder('user')
      .where('user.role IN (:...roles)', {
        roles: [UserRole.PHARMACY, UserRole.HOSPITAL],
      })
      .andWhere('user.isActive = :isActive', { isActive: true })
      .andWhere('user.latitude IS NOT NULL')
      .andWhere('user.longitude IS NOT NULL')
      .andWhere(
        `ST_DWithin(
          ST_Point(user.longitude, user.latitude)::geography,
          ST_Point(:longitude, :latitude)::geography,
          :radius * 1000
        )`,
        { latitude, longitude, radius },
      )
      .getMany();

    if (nearbyUsers.length === 0) {
      return {
        medicines,
        total: medicines.length,
        hasLocation: true,
        nearbyAvailability: [],
      };
    }

    // Find inventory for these medicines in nearby locations
    const inventory = await this.inventoryRepository
      .createQueryBuilder('inventory')
      .leftJoinAndSelect('inventory.user', 'user')
      .leftJoinAndSelect('inventory.medicine', 'medicine')
      .where('inventory.medicineId IN (:...medicineIds)', { medicineIds })
      .andWhere('inventory.userId IN (:...userIds)', {
        userIds: nearbyUsers.map((u) => u.id),
      })
      .andWhere('inventory.currentStock >= :minStock', { minStock })
      .andWhere('inventory.isActive = :isActive', { isActive: true })
      .getMany();

    // Group by medicine and calculate distances
    const availabilityMap = new Map();

    for (const item of inventory) {
      const distance = this.calculateDistance(
        latitude,
        longitude,
        item.user.latitude,
        item.user.longitude,
      );

      if (!availabilityMap.has(item.medicineId)) {
        availabilityMap.set(item.medicineId, []);
      }

      availabilityMap.get(item.medicineId).push({
        user: {
          id: item.user.id,
          businessName: item.user.businessName,
          address: item.user.address,
          city: item.user.city,
          phoneNumber: item.user.phoneNumber,
          role: item.user.role,
        },
        stock: item.currentStock,
        unitPrice: item.unitPrice,
        sellingPrice: item.sellingPrice,
        distance: Math.round(distance * 100) / 100, // Round to 2 decimal places
        lastUpdated: item.lastUpdatedAt,
      });
    }

    // Sort by distance for each medicine
    for (const [medicineId, availability] of availabilityMap) {
      availability.sort((a, b) => a.distance - b.distance);
    }

    return {
      medicines,
      total: medicines.length,
      hasLocation: true,
      nearbyAvailability: Array.from(availabilityMap.entries()).map(
        ([medicineId, availability]) => ({
          medicineId,
          availability,
        }),
      ),
    };
  }

  private calculateDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number,
  ): number {
    const R = 6371; // Earth's radius in kilometers
    const dLat = this.deg2rad(lat2 - lat1);
    const dLon = this.deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.deg2rad(lat1)) *
        Math.cos(this.deg2rad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private deg2rad(deg: number): number {
    return deg * (Math.PI / 180);
  }

  async getMedicineCategories() {
    const categories = await this.medicineRepository
      .createQueryBuilder('medicine')
      .select('medicine.category', 'category')
      .where('medicine.isActive = :isActive', { isActive: true })
      .groupBy('medicine.category')
      .orderBy('medicine.category', 'ASC')
      .getRawMany();

    return categories.map((item) => item.category);
  }

  async getPopularMedicines(limit = 10) {
    return this.medicineRepository
      .createQueryBuilder('medicine')
      .where('medicine.isActive = :isActive', { isActive: true })
      .orderBy('medicine.searchCount', 'DESC')
      .limit(limit)
      .getMany();
  }
}




