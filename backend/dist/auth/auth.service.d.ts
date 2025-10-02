import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { UserRole } from '../enums/user-role.enum';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
export declare class AuthService {
    private userRepository;
    private jwtService;
    constructor(userRepository: Repository<User>, jwtService: JwtService);
    validateUser(email: string, password: string): Promise<any>;
    login(loginDto: LoginDto): Promise<{
        access_token: string;
        user: {
            id: any;
            email: any;
            role: any;
        };
    }>;
    register(registerDto: RegisterDto): Promise<{
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        role: UserRole;
        phoneNumber: string;
        address: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
        latitude: number;
        longitude: number;
        isActive: boolean;
        lastLoginAt: Date;
        createdAt: Date;
        updatedAt: Date;
        inventories: import("../entities/inventory.entity").Inventory[];
        transactions: import("../entities/transaction.entity").Transaction[];
        licenseNumber: string;
        businessName: string;
        businessType: string;
        supplierApiUrl: string;
        supplierApiKey: string;
        supplierConfig: Record<string, any>;
    }>;
    getProfile(userId: string): Promise<User>;
    updateProfile(userId: string, updateData: Partial<User>): Promise<User>;
    changePassword(userId: string, oldPassword: string, newPassword: string): Promise<{
        message: string;
    }>;
}
