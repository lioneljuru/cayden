import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaction } from '../entities/transaction.entity';
import { User } from '../entities/user.entity';
import { Medicine } from '../entities/medicine.entity';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { TransactionType } from '../enums/transaction-type.enum';
import { TransactionStatus } from '../enums/transaction-status.enum';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(Transaction)
    private transactionRepository: Repository<Transaction>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Medicine)
    private medicineRepository: Repository<Medicine>,
  ) {}

  async create(userId: string, createTransactionDto: CreateTransactionDto) {
    const { medicineId, requestedByUserId, ...transactionData } = createTransactionDto;

    // Verify medicine exists
    const medicine = await this.medicineRepository.findOne({
      where: { id: medicineId, isActive: true },
    });

    if (!medicine) {
      throw new NotFoundException('Medicine not found');
    }

    // Verify requested by user exists (if provided)
    if (requestedByUserId) {
      const requestedBy = await this.userRepository.findOne({
        where: { id: requestedByUserId, isActive: true },
      });

      if (!requestedBy) {
        throw new NotFoundException('Requested by user not found');
      }
    }

    const transaction = this.transactionRepository.create({
      ...transactionData,
      userId,
      medicineId,
      requestedByUserId,
      requestedAt: new Date(),
    });

    return this.transactionRepository.save(transaction);
  }

  async findAll(
    userId: string,
    type?: TransactionType,
    status?: TransactionStatus,
    limit = 20,
    offset = 0,
  ) {
    const query = this.transactionRepository
      .createQueryBuilder('transaction')
      .leftJoinAndSelect('transaction.medicine', 'medicine')
      .leftJoinAndSelect('transaction.requestedBy', 'requestedBy')
      .leftJoinAndSelect('transaction.fulfilledBy', 'fulfilledBy')
      .where('transaction.userId = :userId', { userId });

    if (type) {
      query.andWhere('transaction.type = :type', { type });
    }

    if (status) {
      query.andWhere('transaction.status = :status', { status });
    }

    const [transactions, total] = await query
      .orderBy('transaction.createdAt', 'DESC')
      .limit(limit)
      .offset(offset)
      .getManyAndCount();

    return {
      transactions,
      total,
      limit,
      offset,
    };
  }

  async findOne(userId: string, id: string) {
    const transaction = await this.transactionRepository.findOne({
      where: { id, userId },
      relations: ['medicine', 'requestedBy', 'fulfilledBy'],
    });

    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    return transaction;
  }

  async update(userId: string, id: string, updateTransactionDto: UpdateTransactionDto) {
    const transaction = await this.findOne(userId, id);
    Object.assign(transaction, updateTransactionDto);
    return this.transactionRepository.save(transaction);
  }

  async updateStatus(
    userId: string,
    id: string,
    status: TransactionStatus,
    notes?: string,
  ) {
    const transaction = await this.findOne(userId, id);
    
    transaction.status = status;
    
    if (status === TransactionStatus.COMPLETED) {
      transaction.fulfilledAt = new Date();
      transaction.fulfilledByUserId = userId;
    }

    if (notes) {
      transaction.notes = notes;
    }

    return this.transactionRepository.save(transaction);
  }

  async getTransactionHistory(medicineId: string, limit = 50) {
    return this.transactionRepository
      .createQueryBuilder('transaction')
      .leftJoinAndSelect('transaction.user', 'user')
      .leftJoinAndSelect('transaction.medicine', 'medicine')
      .where('transaction.medicineId = :medicineId', { medicineId })
      .orderBy('transaction.createdAt', 'DESC')
      .limit(limit)
      .getMany();
  }

  async getTransactionStats(userId: string, days = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const stats = await this.transactionRepository
      .createQueryBuilder('transaction')
      .select([
        'transaction.type as type',
        'transaction.status as status',
        'COUNT(*) as count',
        'SUM(transaction.quantity) as totalQuantity',
        'SUM(transaction.totalPrice) as totalValue',
      ])
      .where('transaction.userId = :userId', { userId })
      .andWhere('transaction.createdAt >= :startDate', { startDate })
      .groupBy('transaction.type, transaction.status')
      .getRawMany();

    return stats;
  }
}




