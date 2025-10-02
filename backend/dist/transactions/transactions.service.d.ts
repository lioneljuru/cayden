import { Repository } from 'typeorm';
import { Transaction } from '../entities/transaction.entity';
import { User } from '../entities/user.entity';
import { Medicine } from '../entities/medicine.entity';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { TransactionType } from '../enums/transaction-type.enum';
import { TransactionStatus } from '../enums/transaction-status.enum';
export declare class TransactionsService {
    private transactionRepository;
    private userRepository;
    private medicineRepository;
    constructor(transactionRepository: Repository<Transaction>, userRepository: Repository<User>, medicineRepository: Repository<Medicine>);
    create(userId: string, createTransactionDto: CreateTransactionDto): Promise<Transaction>;
    findAll(userId: string, type?: TransactionType, status?: TransactionStatus, limit?: number, offset?: number): Promise<{
        transactions: Transaction[];
        total: number;
        limit: number;
        offset: number;
    }>;
    findOne(userId: string, id: string): Promise<Transaction>;
    update(userId: string, id: string, updateTransactionDto: UpdateTransactionDto): Promise<Transaction>;
    updateStatus(userId: string, id: string, status: TransactionStatus, notes?: string): Promise<Transaction>;
    getTransactionHistory(medicineId: string, limit?: number): Promise<Transaction[]>;
    getTransactionStats(userId: string, days?: number): Promise<any[]>;
}
