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
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../entities/user.entity");
let UsersService = class UsersService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async findAll(role, isActive) {
        const query = this.userRepository.createQueryBuilder('user');
        if (role) {
            query.andWhere('user.role = :role', { role });
        }
        if (isActive !== undefined) {
            query.andWhere('user.isActive = :isActive', { isActive });
        }
        return query
            .select([
            'user.id',
            'user.email',
            'user.firstName',
            'user.lastName',
            'user.role',
            'user.businessName',
            'user.businessType',
            'user.city',
            'user.state',
            'user.isActive',
            'user.createdAt',
        ])
            .orderBy('user.createdAt', 'DESC')
            .getMany();
    }
    async findOne(id) {
        const user = await this.userRepository.findOne({
            where: { id },
            select: [
                'id',
                'email',
                'firstName',
                'lastName',
                'role',
                'phoneNumber',
                'address',
                'city',
                'state',
                'zipCode',
                'country',
                'latitude',
                'longitude',
                'businessName',
                'businessType',
                'licenseNumber',
                'isActive',
                'createdAt',
                'lastLoginAt',
            ],
        });
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        return user;
    }
    async findByRole(role) {
        return this.userRepository.find({
            where: { role, isActive: true },
            select: [
                'id',
                'email',
                'firstName',
                'lastName',
                'businessName',
                'city',
                'state',
                'latitude',
                'longitude',
            ],
        });
    }
    async updateLastLogin(id) {
        await this.userRepository.update(id, {
            lastLoginAt: new Date(),
        });
    }
    async deactivateUser(id) {
        await this.userRepository.update(id, {
            isActive: false,
        });
    }
    async activateUser(id) {
        await this.userRepository.update(id, {
            isActive: true,
        });
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], UsersService);
//# sourceMappingURL=users.service.js.map