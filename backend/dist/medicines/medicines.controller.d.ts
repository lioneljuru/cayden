import { MedicinesService } from './medicines.service';
import { CreateMedicineDto } from './dto/create-medicine.dto';
import { UpdateMedicineDto } from './dto/update-medicine.dto';
export declare class MedicinesController {
    private readonly medicinesService;
    constructor(medicinesService: MedicinesService);
    create(createMedicineDto: CreateMedicineDto): Promise<import("../entities/medicine.entity").Medicine>;
    findAll(category?: string, prescriptionRequired?: boolean, limit?: number, offset?: number): Promise<{
        medicines: import("../entities/medicine.entity").Medicine[];
        total: number;
        limit: number;
        offset: number;
    }>;
    search(query: string, limit?: number): Promise<import("../entities/medicine.entity").Medicine[]>;
    getCategories(): Promise<any[]>;
    findOne(id: string): Promise<import("../entities/medicine.entity").Medicine>;
    update(id: string, updateMedicineDto: UpdateMedicineDto): Promise<import("../entities/medicine.entity").Medicine>;
    remove(id: string): Promise<import("../entities/medicine.entity").Medicine>;
}
