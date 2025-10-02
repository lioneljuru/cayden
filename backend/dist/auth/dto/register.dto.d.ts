import { UserRole } from '../../enums/user-role.enum';
export declare class RegisterDto {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    phoneNumber?: string;
    address?: string;
    city?: string;
    state?: string;
    zipCode?: string;
    country?: string;
    latitude?: number;
    longitude?: number;
    businessName?: string;
    businessType?: string;
    licenseNumber?: string;
    supplierApiUrl?: string;
    supplierApiKey?: string;
}
