import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private readonly aiServiceUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.aiServiceUrl = this.configService.get('AI_SERVICE_URL', 'http://localhost:8001');
  }

  async getInventoryRecommendations(userId: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.aiServiceUrl}/recommendations/inventory/${userId}`),
      );
      return (response as any).data;
    } catch (error) {
      this.logger.error('Failed to get inventory recommendations', error);
      throw error;
    }
  }

  async getDemandForecast(medicineId: string, days = 30) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.aiServiceUrl}/forecast/demand/${medicineId}?days=${days}`),
      );
      return (response as any).data;
    } catch (error) {
      this.logger.error('Failed to get demand forecast', error);
      throw error;
    }
  }

  async getRedistributionSuggestions() {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.aiServiceUrl}/recommendations/redistribution`),
      );
      return (response as any).data;
    } catch (error) {
      this.logger.error('Failed to get redistribution suggestions', error);
      throw error;
    }
  }

  async getStockOptimization(userId: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.aiServiceUrl}/optimization/stock/${userId}`),
      );
      return (response as any).data;
    } catch (error) {
      this.logger.error('Failed to get stock optimization', error);
      throw error;
    }
  }

  async getSeasonalInsights(medicineId?: string) {
    try {
      const url = medicineId 
        ? `${this.aiServiceUrl}/insights/seasonal/${medicineId}`
        : `${this.aiServiceUrl}/insights/seasonal`;
      
      const response = await firstValueFrom(
        this.httpService.get(url),
      );
      return (response as any).data;
    } catch (error) {
      this.logger.error('Failed to get seasonal insights', error);
      throw error;
    }
  }

  async triggerInventoryAnalysis(userId: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.post(`${this.aiServiceUrl}/analysis/inventory`, { userId }),
      );
      return (response as any).data;
    } catch (error) {
      this.logger.error('Failed to trigger inventory analysis', error);
      throw error;
    }
  }

  async getAlerts(userId: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.aiServiceUrl}/alerts/${userId}`),
      );
      return (response as any).data;
    } catch (error) {
      this.logger.error('Failed to get alerts', error);
      throw error;
    }
  }
}

