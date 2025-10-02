import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
export declare class AiService {
    private readonly httpService;
    private readonly configService;
    private readonly logger;
    private readonly aiServiceUrl;
    constructor(httpService: HttpService, configService: ConfigService);
    getInventoryRecommendations(userId: string): Promise<any>;
    getDemandForecast(medicineId: string, days?: number): Promise<any>;
    getRedistributionSuggestions(): Promise<any>;
    getStockOptimization(userId: string): Promise<any>;
    getSeasonalInsights(medicineId?: string): Promise<any>;
    triggerInventoryAnalysis(userId: string): Promise<any>;
    getAlerts(userId: string): Promise<any>;
}
