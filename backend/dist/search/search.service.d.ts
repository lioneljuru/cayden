import { Repository } from 'typeorm';
import { Medicine } from '../entities/medicine.entity';
import { Inventory } from '../entities/inventory.entity';
import { User } from '../entities/user.entity';
import { SearchDto } from './dto/search.dto';
export declare class SearchService {
    private medicineRepository;
    private inventoryRepository;
    private userRepository;
    constructor(medicineRepository: Repository<Medicine>, inventoryRepository: Repository<Inventory>, userRepository: Repository<User>);
    searchMedicines(searchDto: SearchDto): Promise<{
        medicines: Medicine[];
        total: number;
        hasLocation: boolean;
        nearbyAvailability: {
            medicineId: any;
            availability: any;
        }[];
    } | {
        medicines: Medicine[];
        total: number;
        hasLocation: boolean;
    }>;
    private findNearbyAvailability;
    private calculateDistance;
    private deg2rad;
    getMedicineCategories(): Promise<any[]>;
    getPopularMedicines(limit?: number): Promise<Medicine[]>;
}
