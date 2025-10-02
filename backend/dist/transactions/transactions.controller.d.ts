import { TransactionsService } from './transactions.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { TransactionType } from '../enums/transaction-type.enum';
import { TransactionStatus } from '../enums/transaction-status.enum';
export declare class TransactionsController {
    private readonly transactionsService;
    constructor(transactionsService: TransactionsService);
    create(req: any, createTransactionDto: CreateTransactionDto): Promise<import("../entities/transaction.entity").Transaction>;
    findAll(req: any, type?: TransactionType, status?: TransactionStatus, limit?: number, offset?: number): Promise<{
        transactions: import("../entities/transaction.entity").Transaction[];
        total: number;
        limit: number;
        offset: number;
    }>;
    getStats(req: any, days?: number): Promise<any[]>;
    getMedicineHistory(medicineId: string, limit?: number): Promise<import("../entities/transaction.entity").Transaction[]>;
    findOne(req: any, id: string): Promise<import("../entities/transaction.entity").Transaction>;
    update(req: any, id: string, updateTransactionDto: UpdateTransactionDto): Promise<import("../entities/transaction.entity").Transaction>;
    updateStatus(req: any, id: string, status: TransactionStatus, notes?: string): Promise<import("../entities/transaction.entity").Transaction>;
}
