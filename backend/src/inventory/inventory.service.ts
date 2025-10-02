import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inventory } from '../entities/inventory.entity';
import { Medicine } from '../entities/medicine.entity';
import { User } from '../entities/user.entity';
import { CreateInventoryDto } from './dto/create-inventory.dto';
import { UpdateInventoryDto } from './dto/update-inventory.dto';
import { AdjustStockDto } from './dto/adjust-stock.dto';

@Injectable()
export class InventoryService {
  constructor(
    @InjectRepository(Inventory)
    private inventoryRepository: Repository<Inventory>,
    @InjectRepository(Medicine)
    private medicineRepository: Repository<Medicine>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async create(userId: string, createInventoryDto: CreateInventoryDto) {
    const { medicineId, ...inventoryData } = createInventoryDto;

    // Check if medicine exists
    const medicine = await this.medicineRepository.findOne({
      where: { id: medicineId, isActive: true },
    });

    if (!medicine) {
      throw new NotFoundException('Medicine not found');
    }

    // Check if inventory already exists for this user and medicine
    const existingInventory = await this.inventoryRepository.findOne({
      where: { userId, medicineId },
    });

    if (existingInventory) {
      throw new BadRequestException('Inventory for this medicine already exists');
    }

    const inventory = this.inventoryRepository.create({
      ...inventoryData,
      userId,
      medicineId,
      lastUpdatedAt: new Date(),
    });

    return this.inventoryRepository.save(inventory);
  }

  async findAll(userId: string, includeExpired = false) {
    const query = this.inventoryRepository
      .createQueryBuilder('inventory')
      .leftJoinAndSelect('inventory.medicine', 'medicine')
      .where('inventory.userId = :userId', { userId })
      .andWhere('inventory.isActive = :isActive', { isActive: true });

    if (!includeExpired) {
      query.andWhere('inventory.expirationDate IS NULL OR inventory.expirationDate > :now', {
        now: new Date(),
      });
    }

    return query
      .orderBy('inventory.lastUpdatedAt', 'DESC')
      .getMany();
  }

  async findOne(userId: string, id: string) {
    const inventory = await this.inventoryRepository.findOne({
      where: { id, userId, isActive: true },
      relations: ['medicine'],
    });

    if (!inventory) {
      throw new NotFoundException('Inventory item not found');
    }

    return inventory;
  }

  async update(userId: string, id: string, updateInventoryDto: UpdateInventoryDto) {
    const inventory = await this.findOne(userId, id);
    Object.assign(inventory, updateInventoryDto);
    inventory.lastUpdatedAt = new Date();
    return this.inventoryRepository.save(inventory);
  }

  async adjustStock(userId: string, id: string, adjustStockDto: AdjustStockDto) {
    const inventory = await this.findOne(userId, id);
    const { quantity, reason, notes } = adjustStockDto;

    const newStock = inventory.currentStock + quantity;

    if (newStock < 0) {
      throw new BadRequestException('Insufficient stock for this adjustment');
    }

    inventory.currentStock = newStock;
    inventory.lastUpdatedAt = new Date();

    if (notes) {
      inventory.notes = notes;
    }

    const updatedInventory = await this.inventoryRepository.save(inventory);

    // TODO: Create transaction record for audit trail
    // This would be handled by the transactions service

    return updatedInventory;
  }

  async remove(userId: string, id: string) {
    const inventory = await this.findOne(userId, id);
    inventory.isActive = false;
    return this.inventoryRepository.save(inventory);
  }

  async getLowStockItems(userId: string) {
    return this.inventoryRepository
      .createQueryBuilder('inventory')
      .leftJoinAndSelect('inventory.medicine', 'medicine')
      .where('inventory.userId = :userId', { userId })
      .andWhere('inventory.isActive = :isActive', { isActive: true })
      .andWhere('inventory.currentStock <= inventory.reorderPoint')
      .orderBy('inventory.currentStock', 'ASC')
      .getMany();
  }

  async getExpiringItems(userId: string, days = 30) {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + days);

    return this.inventoryRepository
      .createQueryBuilder('inventory')
      .leftJoinAndSelect('inventory.medicine', 'medicine')
      .where('inventory.userId = :userId', { userId })
      .andWhere('inventory.isActive = :isActive', { isActive: true })
      .andWhere('inventory.expirationDate IS NOT NULL')
      .andWhere('inventory.expirationDate <= :futureDate', { futureDate })
      .orderBy('inventory.expirationDate', 'ASC')
      .getMany();
  }

  async getInventorySummary(userId: string) {
    const totalItems = await this.inventoryRepository.count({
      where: { userId, isActive: true },
    });

    const lowStockItems = await this.inventoryRepository
      .createQueryBuilder('inventory')
      .where('inventory.userId = :userId', { userId })
      .andWhere('inventory.isActive = :isActive', { isActive: true })
      .andWhere('inventory.currentStock <= inventory.reorderPoint')
      .getCount();

    const outOfStockItems = await this.inventoryRepository
      .createQueryBuilder('inventory')
      .where('inventory.userId = :userId', { userId })
      .andWhere('inventory.isActive = :isActive', { isActive: true })
      .andWhere('inventory.currentStock = 0')
      .getCount();

    const expiringItems = await this.inventoryRepository
      .createQueryBuilder('inventory')
      .where('inventory.userId = :userId', { userId })
      .andWhere('inventory.isActive = :isActive', { isActive: true })
      .andWhere('inventory.expirationDate IS NOT NULL')
      .andWhere('inventory.expirationDate <= :futureDate', {
        futureDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      })
      .getCount();

    return {
      totalItems,
      lowStockItems,
      outOfStockItems,
      expiringItems,
    };
  }
}




