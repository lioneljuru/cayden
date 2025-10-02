import { UsersService } from './users.service';
import { UserRole } from '../enums/user-role.enum';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(role?: UserRole, isActive?: boolean): Promise<import("../entities/user.entity").User[]>;
    findOne(id: string): Promise<import("../entities/user.entity").User>;
    findByRole(role: UserRole): Promise<import("../entities/user.entity").User[]>;
}
