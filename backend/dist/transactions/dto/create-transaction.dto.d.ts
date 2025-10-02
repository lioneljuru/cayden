import { TransactionType } from '../../enums/transaction-type.enum';
export declare class CreateTransactionDto {
    type: TransactionType;
    medicineId: string;
    quantity: number;
    unitPrice?: number;
    totalPrice?: number;
    notes?: string;
    metadata?: Record<string, any>;
    requestedByUserId?: string;
    supplierTransactionId?: string;
    supplierData?: Record<string, any>;
}
