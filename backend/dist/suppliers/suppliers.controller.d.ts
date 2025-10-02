import { SuppliersService } from './suppliers.service';
import { CreateSupplierDto } from './dto/create-supplier.dto';
import { UpdateSupplierDto } from './dto/update-supplier.dto';
export declare class SuppliersController {
    private readonly suppliersService;
    constructor(suppliersService: SuppliersService);
    create(createSupplierDto: CreateSupplierDto): Promise<import("../entities/supplier.entity").Supplier>;
    findAll(): Promise<import("../entities/supplier.entity").Supplier[]>;
    findOne(id: string): Promise<import("../entities/supplier.entity").Supplier>;
    update(id: string, updateSupplierDto: UpdateSupplierDto): Promise<import("../entities/supplier.entity").Supplier>;
    remove(id: string): Promise<import("../entities/supplier.entity").Supplier>;
    testConnection(id: string): Promise<{
        success: boolean;
        message: string;
        timestamp: Date;
    }>;
    syncInventory(id: string): Promise<{
        success: boolean;
        message: string;
        recordsSynced: number;
        timestamp: Date;
    }>;
}
