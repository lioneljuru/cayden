import { User } from './user.entity';
import { Medicine } from './medicine.entity';
export declare class Inventory {
    id: string;
    userId: string;
    medicineId: string;
    currentStock: number;
    minimumStock: number;
    maximumStock: number;
    reorderPoint: number;
    reorderQuantity: number;
    unitPrice: number;
    sellingPrice: number;
    expirationDate: Date;
    lastRestockedAt: Date;
    lastUpdatedAt: Date;
    batchInfo: {
        batchNumber: string;
        supplier: string;
        receivedDate: Date;
        expiryDate: Date;
    };
    location: {
        shelf: string;
        section: string;
        position: string;
    };
    isActive: boolean;
    notes: string;
    createdAt: Date;
    updatedAt: Date;
    user: User;
    medicine: Medicine;
    get isLowStock(): boolean;
    get isOutOfStock(): boolean;
    get isExpired(): boolean;
    get isExpiringSoon(): boolean;
}
