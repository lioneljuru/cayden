import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { UserRole } from '../enums/user-role.enum';
export declare class UsersService {
    private userRepository;
    constructor(userRepository: Repository<User>);
    findAll(role?: UserRole, isActive?: boolean): Promise<User[]>;
    findOne(id: string): Promise<User>;
    findByRole(role: UserRole): Promise<User[]>;
    updateLastLogin(id: string): Promise<void>;
    deactivateUser(id: string): Promise<void>;
    activateUser(id: string): Promise<void>;
}
