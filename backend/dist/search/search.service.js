"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const medicine_entity_1 = require("../entities/medicine.entity");
const inventory_entity_1 = require("../entities/inventory.entity");
const user_entity_1 = require("../entities/user.entity");
const user_role_enum_1 = require("../enums/user-role.enum");
let SearchService = class SearchService {
    constructor(medicineRepository, inventoryRepository, userRepository) {
        this.medicineRepository = medicineRepository;
        this.inventoryRepository = inventoryRepository;
        this.userRepository = userRepository;
    }
    async searchMedicines(searchDto) {
        const { query, category, prescriptionRequired, latitude, longitude, radius = 10, minStock = 1, limit = 20, offset = 0, } = searchDto;
        let medicineQuery = this.medicineRepository
            .createQueryBuilder('medicine')
            .where('medicine.isActive = :isActive', { isActive: true });
        if (query) {
            medicineQuery = medicineQuery.andWhere('(LOWER(medicine.name) LIKE LOWER(:query) OR LOWER(medicine.genericName) LIKE LOWER(:query) OR LOWER(medicine.brandName) LIKE LOWER(:query))', { query: `%${query}%` });
        }
        if (category) {
            medicineQuery = medicineQuery.andWhere('medicine.category = :category', {
                category,
            });
        }
        if (prescriptionRequired !== undefined) {
            medicineQuery = medicineQuery.andWhere('medicine.prescriptionRequired = :prescriptionRequired', { prescriptionRequired });
        }
        const medicines = await medicineQuery
            .orderBy('medicine.searchCount', 'DESC')
            .addOrderBy('medicine.name', 'ASC')
            .limit(limit)
            .offset(offset)
            .getMany();
        if (medicines.length > 0) {
            await this.medicineRepository.increment({ id: (0, typeorm_2.In)(medicines.map((m) => m.id)) }, 'searchCount', 1);
        }
        if (latitude && longitude) {
            return this.findNearbyAvailability(medicines, latitude, longitude, radius, minStock);
        }
        return {
            medicines,
            total: medicines.length,
            hasLocation: false,
        };
    }
    async findNearbyAvailability(medicines, latitude, longitude, radius, minStock) {
        const medicineIds = medicines.map((m) => m.id);
        const nearbyUsers = await this.userRepository
            .createQueryBuilder('user')
            .where('user.role IN (:...roles)', {
            roles: [user_role_enum_1.UserRole.PHARMACY, user_role_enum_1.UserRole.HOSPITAL],
        })
            .andWhere('user.isActive = :isActive', { isActive: true })
            .andWhere('user.latitude IS NOT NULL')
            .andWhere('user.longitude IS NOT NULL')
            .andWhere(`ST_DWithin(
          ST_Point(user.longitude, user.latitude)::geography,
          ST_Point(:longitude, :latitude)::geography,
          :radius * 1000
        )`, { latitude, longitude, radius })
            .getMany();
        if (nearbyUsers.length === 0) {
            return {
                medicines,
                total: medicines.length,
                hasLocation: true,
                nearbyAvailability: [],
            };
        }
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
        const availabilityMap = new Map();
        for (const item of inventory) {
            const distance = this.calculateDistance(latitude, longitude, item.user.latitude, item.user.longitude);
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
                distance: Math.round(distance * 100) / 100,
                lastUpdated: item.lastUpdatedAt,
            });
        }
        for (const [medicineId, availability] of availabilityMap) {
            availability.sort((a, b) => a.distance - b.distance);
        }
        return {
            medicines,
            total: medicines.length,
            hasLocation: true,
            nearbyAvailability: Array.from(availabilityMap.entries()).map(([medicineId, availability]) => ({
                medicineId,
                availability,
            })),
        };
    }
    calculateDistance(lat1, lon1, lat2, lon2) {
        const R = 6371;
        const dLat = this.deg2rad(lat2 - lat1);
        const dLon = this.deg2rad(lon2 - lon1);
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(this.deg2rad(lat1)) *
                Math.cos(this.deg2rad(lat2)) *
                Math.sin(dLon / 2) *
                Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }
    deg2rad(deg) {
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
};
exports.SearchService = SearchService;
exports.SearchService = SearchService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(medicine_entity_1.Medicine)),
    __param(1, (0, typeorm_1.InjectRepository)(inventory_entity_1.Inventory)),
    __param(2, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], SearchService);
//# sourceMappingURL=search.service.js.map