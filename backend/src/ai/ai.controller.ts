import {
  Controller,
  Get,
  Post,
  Param,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { AiService } from './ai.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Get('recommendations/inventory')
  getInventoryRecommendations(@Request() req) {
    return this.aiService.getInventoryRecommendations(req.user.id);
  }

  @Get('forecast/demand/:medicineId')
  getDemandForecast(
    @Param('medicineId') medicineId: string,
    @Query('days') days?: number,
  ) {
    return this.aiService.getDemandForecast(medicineId, days);
  }

  @Get('recommendations/redistribution')
  getRedistributionSuggestions() {
    return this.aiService.getRedistributionSuggestions();
  }

  @Get('optimization/stock')
  getStockOptimization(@Request() req) {
    return this.aiService.getStockOptimization(req.user.id);
  }

  @Get('insights/seasonal')
  getSeasonalInsights(@Query('medicineId') medicineId?: string) {
    return this.aiService.getSeasonalInsights(medicineId);
  }

  @Post('analysis/inventory')
  triggerInventoryAnalysis(@Request() req) {
    return this.aiService.triggerInventoryAnalysis(req.user.id);
  }

  @Get('alerts')
  getAlerts(@Request() req) {
    return this.aiService.getAlerts(req.user.id);
  }
}




