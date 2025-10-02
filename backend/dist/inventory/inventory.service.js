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
exports.InventoryService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const inventory_entity_1 = require("../entities/inventory.entity");
const medicine_entity_1 = require("../entities/medicine.entity");
const user_entity_1 = require("../entities/user.entity");
let InventoryService = class InventoryService {
    constructor(inventoryRepository, medicineRepository, userRepository) {
        this.inventoryRepository = inventoryRepository;
        this.medicineRepository = medicineRepository;
        this.userRepository = userRepository;
    }
    async create(userId, createInventoryDto) {
        const { medicineId, ...inventoryData } = createInventoryDto;
        const medicine = await this.medicineRepository.findOne({
            where: { id: medicineId, isActive: true },
        });
        if (!medicine) {
            throw new common_1.NotFoundException('Medicine not found');
        }
        const existingInventory = await this.inventoryRepository.findOne({
            where: { userId, medicineId },
        });
        if (existingInventory) {
            throw new common_1.BadRequestException('Inventory for this medicine already exists');
        }
        const inventory = this.inventoryRepository.create({
            ...inventoryData,
            userId,
            medicineId,
            lastUpdatedAt: new Date(),
        });
        return this.inventoryRepository.save(inventory);
    }
    async findAll(userId, includeExpired = false) {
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
    async findOne(userId, id) {
        const inventory = await this.inventoryRepository.findOne({
            where: { id, userId, isActive: true },
            relations: ['medicine'],
        });
        if (!inventory) {
            throw new common_1.NotFoundException('Inventory item not found');
        }
        return inventory;
    }
    async update(userId, id, updateInventoryDto) {
        const inventory = await this.findOne(userId, id);
        Object.assign(inventory, updateInventoryDto);
        inventory.lastUpdatedAt = new Date();
        return this.inventoryRepository.save(inventory);
    }
    async adjustStock(userId, id, adjustStockDto) {
        const inventory = await this.findOne(userId, id);
        const { quantity, reason, notes } = adjustStockDto;
        const newStock = inventory.currentStock + quantity;
        if (newStock < 0) {
            throw new common_1.BadRequestException('Insufficient stock for this adjustment');
        }
        inventory.currentStock = newStock;
        inventory.lastUpdatedAt = new Date();
        if (notes) {
            inventory.notes = notes;
        }
        const updatedInventory = await this.inventoryRepository.save(inventory);
        return updatedInventory;
    }
    async remove(userId, id) {
        const inventory = await this.findOne(userId, id);
        inventory.isActive = false;
        return this.inventoryRepository.save(inventory);
    }
    async getLowStockItems(userId) {
        return this.inventoryRepository
            .createQueryBuilder('inventory')
            .leftJoinAndSelect('inventory.medicine', 'medicine')
            .where('inventory.userId = :userId', { userId })
            .andWhere('inventory.isActive = :isActive', { isActive: true })
            .andWhere('inventory.currentStock <= inventory.reorderPoint')
            .orderBy('inventory.currentStock', 'ASC')
            .getMany();
    }
    async getExpiringItems(userId, days = 30) {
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
    async getInventorySummary(userId) {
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
};
exports.InventoryService = InventoryService;
exports.InventoryService = InventoryService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(inventory_entity_1.Inventory)),
    __param(1, (0, typeorm_1.InjectRepository)(medicine_entity_1.Medicine)),
    __param(2, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], InventoryService);
//# sourceMappingURL=inventory.service.js.map