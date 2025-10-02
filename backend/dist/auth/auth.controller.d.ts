import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(registerDto: RegisterDto): Promise<{
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        role: import("../enums/user-role.enum").UserRole;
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
    login(loginDto: LoginDto): Promise<{
        access_token: string;
        user: {
            id: any;
            email: any;
            role: any;
        };
    }>;
    getProfile(req: any): Promise<import("../entities/user.entity").User>;
    updateProfile(req: any, updateData: any): Promise<import("../entities/user.entity").User>;
    changePassword(req: any, changePasswordDto: ChangePasswordDto): Promise<{
        message: string;
    }>;
}
