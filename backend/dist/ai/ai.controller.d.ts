import { AiService } from './ai.service';
export declare class AiController {
    private readonly aiService;
    constructor(aiService: AiService);
    getInventoryRecommendations(req: any): Promise<any>;
    getDemandForecast(medicineId: string, days?: number): Promise<any>;
    getRedistributionSuggestions(): Promise<any>;
    getStockOptimization(req: any): Promise<any>;
    getSeasonalInsights(medicineId?: string): Promise<any>;
    triggerInventoryAnalysis(req: any): Promise<any>;
    getAlerts(req: any): Promise<any>;
}
