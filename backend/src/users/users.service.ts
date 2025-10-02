import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { UserRole } from '../enums/user-role.enum';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async findAll(role?: UserRole, isActive?: boolean) {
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

  async findOne(id: string) {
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
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async findByRole(role: UserRole) {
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

  async updateLastLogin(id: string) {
    await this.userRepository.update(id, {
      lastLoginAt: new Date(),
    });
  }

  async deactivateUser(id: string) {
    await this.userRepository.update(id, {
      isActive: false,
    });
  }

  async activateUser(id: string) {
    await this.userRepository.update(id, {
      isActive: true,
    });
  }
}

