"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const transaction_entity_1 = require("../entities/transaction.entity");
const user_entity_1 = require("../entities/user.entity");
const medicine_entity_1 = require("../entities/medicine.entity");
const transaction_status_enum_1 = require("../enums/transaction-status.enum");
let TransactionsService = class TransactionsService {
    constructor(transactionRepository, userRepository, medicineRepository) {
        this.transactionRepository = transactionRepository;
        this.userRepository = userRepository;
        this.medicineRepository = medicineRepository;
    }
    async create(userId, createTransactionDto) {
        const { medicineId, requestedByUserId, ...transactionData } = createTransactionDto;
        const medicine = await this.medicineRepository.findOne({
            where: { id: medicineId, isActive: true },
        });
        if (!medicine) {
            throw new common_1.NotFoundException('Medicine not found');
        }
        if (requestedByUserId) {
            const requestedBy = await this.userRepository.findOne({
                where: { id: requestedByUserId, isActive: true },
            });
            if (!requestedBy) {
                throw new common_1.NotFoundException('Requested by user not found');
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
    async findAll(userId, type, status, limit = 20, offset = 0) {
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
    async findOne(userId, id) {
        const transaction = await this.transactionRepository.findOne({
            where: { id, userId },
            relations: ['medicine', 'requestedBy', 'fulfilledBy'],
        });
        if (!transaction) {
            throw new common_1.NotFoundException('Transaction not found');
        }
        return transaction;
    }
    async update(userId, id, updateTransactionDto) {
        const transaction = await this.findOne(userId, id);
        Object.assign(transaction, updateTransactionDto);
        return this.transactionRepository.save(transaction);
    }
    async updateStatus(userId, id, status, notes) {
        const transaction = await this.findOne(userId, id);
        transaction.status = status;
        if (status === transaction_status_enum_1.TransactionStatus.COMPLETED) {
            transaction.fulfilledAt = new Date();
            transaction.fulfilledByUserId = userId;
        }
        if (notes) {
            transaction.notes = notes;
        }
        return this.transactionRepository.save(transaction);
    }
    async getTransactionHistory(medicineId, limit = 50) {
        return this.transactionRepository
            .createQueryBuilder('transaction')
            .leftJoinAndSelect('transaction.user', 'user')
            .leftJoinAndSelect('transaction.medicine', 'medicine')
            .where('transaction.medicineId = :medicineId', { medicineId })
            .orderBy('transaction.createdAt', 'DESC')
            .limit(limit)
            .getMany();
    }
    async getTransactionStats(userId, days = 30) {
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
};
exports.TransactionsService = TransactionsService;
exports.TransactionsService = TransactionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(transaction_entity_1.Transaction)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(2, (0, typeorm_1.InjectRepository)(medicine_entity_1.Medicine)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], TransactionsService);
//# sourceMappingURL=transactions.service.js.map