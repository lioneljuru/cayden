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
exports.MedicinesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const medicine_entity_1 = require("../entities/medicine.entity");
let MedicinesService = class MedicinesService {
    constructor(medicineRepository) {
        this.medicineRepository = medicineRepository;
    }
    async create(createMedicineDto) {
        const medicine = this.medicineRepository.create(createMedicineDto);
        return this.medicineRepository.save(medicine);
    }
    async findAll(category, prescriptionRequired, limit = 20, offset = 0) {
        const query = this.medicineRepository
            .createQueryBuilder('medicine')
            .where('medicine.isActive = :isActive', { isActive: true });
        if (category) {
            query.andWhere('medicine.category = :category', { category });
        }
        if (prescriptionRequired !== undefined) {
            query.andWhere('medicine.prescriptionRequired = :prescriptionRequired', {
                prescriptionRequired,
            });
        }
        const [medicines, total] = await query
            .orderBy('medicine.name', 'ASC')
            .limit(limit)
            .offset(offset)
            .getManyAndCount();
        return {
            medicines,
            total,
            limit,
            offset,
        };
    }
    async findOne(id) {
        const medicine = await this.medicineRepository.findOne({
            where: { id, isActive: true },
        });
        if (!medicine) {
            throw new common_1.NotFoundException('Medicine not found');
        }
        return medicine;
    }
    async update(id, updateMedicineDto) {
        const medicine = await this.findOne(id);
        Object.assign(medicine, updateMedicineDto);
        return this.medicineRepository.save(medicine);
    }
    async remove(id) {
        const medicine = await this.findOne(id);
        medicine.isActive = false;
        return this.medicineRepository.save(medicine);
    }
    async getCategories() {
        const categories = await this.medicineRepository
            .createQueryBuilder('medicine')
            .select('medicine.category', 'category')
            .where('medicine.isActive = :isActive', { isActive: true })
            .groupBy('medicine.category')
            .orderBy('medicine.category', 'ASC')
            .getRawMany();
        return categories.map((item) => item.category);
    }
    async search(query, limit = 10) {
        return this.medicineRepository
            .createQueryBuilder('medicine')
            .where('medicine.isActive = :isActive', { isActive: true })
            .andWhere('(LOWER(medicine.name) LIKE LOWER(:query) OR LOWER(medicine.genericName) LIKE LOWER(:query))', { query: `%${query}%` })
            .orderBy('medicine.searchCount', 'DESC')
            .limit(limit)
            .getMany();
    }
};
exports.MedicinesService = MedicinesService;
exports.MedicinesService = MedicinesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(medicine_entity_1.Medicine)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], MedicinesService);
//# sourceMappingURL=medicines.service.js.map