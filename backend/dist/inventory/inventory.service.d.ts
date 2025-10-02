import { Repository } from 'typeorm';
import { Inventory } from '../entities/inventory.entity';
import { Medicine } from '../entities/medicine.entity';
import { User } from '../entities/user.entity';
import { CreateInventoryDto } from './dto/create-inventory.dto';
import { UpdateInventoryDto } from './dto/update-inventory.dto';
import { AdjustStockDto } from './dto/adjust-stock.dto';
export declare class InventoryService {
    private inventoryRepository;
    private medicineRepository;
    private userRepository;
    constructor(inventoryRepository: Repository<Inventory>, medicineRepository: Repository<Medicine>, userRepository: Repository<User>);
    create(userId: string, createInventoryDto: CreateInventoryDto): Promise<Inventory>;
    findAll(userId: string, includeExpired?: boolean): Promise<Inventory[]>;
    findOne(userId: string, id: string): Promise<Inventory>;
    update(userId: string, id: string, updateInventoryDto: UpdateInventoryDto): Promise<Inventory>;
    adjustStock(userId: string, id: string, adjustStockDto: AdjustStockDto): Promise<Inventory>;
    remove(userId: string, id: string): Promise<Inventory>;
    getLowStockItems(userId: string): Promise<Inventory[]>;
    getExpiringItems(userId: string, days?: number): Promise<Inventory[]>;
    getInventorySummary(userId: string): Promise<{
        totalItems: number;
        lowStockItems: number;
        outOfStockItems: number;
        expiringItems: number;
    }>;
}
