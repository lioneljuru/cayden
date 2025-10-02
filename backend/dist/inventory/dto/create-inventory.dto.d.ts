export declare class CreateInventoryDto {
    medicineId: string;
    currentStock: number;
    minimumStock: number;
    maximumStock: number;
    reorderPoint: number;
    reorderQuantity: number;
    unitPrice?: number;
    sellingPrice?: number;
    expirationDate?: string;
    batchInfo?: {
        batchNumber: string;
        supplier: string;
        receivedDate: string;
        expiryDate: string;
    };
    location?: {
        shelf: string;
        section: string;
        position: string;
    };
    notes?: string;
}
