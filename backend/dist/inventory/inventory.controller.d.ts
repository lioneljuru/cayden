import { InventoryService } from './inventory.service';
import { CreateInventoryDto } from './dto/create-inventory.dto';
import { UpdateInventoryDto } from './dto/update-inventory.dto';
import { AdjustStockDto } from './dto/adjust-stock.dto';
export declare class InventoryController {
    private readonly inventoryService;
    constructor(inventoryService: InventoryService);
    create(req: any, createInventoryDto: CreateInventoryDto): Promise<import("../entities/inventory.entity").Inventory>;
    findAll(req: any, includeExpired?: boolean): Promise<import("../entities/inventory.entity").Inventory[]>;
    getSummary(req: any): Promise<{
        totalItems: number;
        lowStockItems: number;
        outOfStockItems: number;
        expiringItems: number;
    }>;
    getLowStockItems(req: any): Promise<import("../entities/inventory.entity").Inventory[]>;
    getExpiringItems(req: any, days?: number): Promise<import("../entities/inventory.entity").Inventory[]>;
    findOne(req: any, id: string): Promise<import("../entities/inventory.entity").Inventory>;
    update(req: any, id: string, updateInventoryDto: UpdateInventoryDto): Promise<import("../entities/inventory.entity").Inventory>;
    adjustStock(req: any, id: string, adjustStockDto: AdjustStockDto): Promise<import("../entities/inventory.entity").Inventory>;
    remove(req: any, id: string): Promise<import("../entities/inventory.entity").Inventory>;
}
