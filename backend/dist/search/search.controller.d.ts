import { SearchService } from './search.service';
import { SearchDto } from './dto/search.dto';
export declare class SearchController {
    private readonly searchService;
    constructor(searchService: SearchService);
    searchMedicines(searchDto: SearchDto): Promise<{
        medicines: import("../entities/medicine.entity").Medicine[];
        total: number;
        hasLocation: boolean;
        nearbyAvailability: {
            medicineId: any;
            availability: any;
        }[];
    } | {
        medicines: import("../entities/medicine.entity").Medicine[];
        total: number;
        hasLocation: boolean;
    }>;
    getCategories(): Promise<any[]>;
    getPopularMedicines(limit?: number): Promise<import("../entities/medicine.entity").Medicine[]>;
}
