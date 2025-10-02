"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var AiService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const config_1 = require("@nestjs/config");
const rxjs_1 = require("rxjs");
let AiService = AiService_1 = class AiService {
    constructor(httpService, configService) {
        this.httpService = httpService;
        this.configService = configService;
        this.logger = new common_1.Logger(AiService_1.name);
        this.aiServiceUrl = this.configService.get('AI_SERVICE_URL', 'http://localhost:8001');
    }
    async getInventoryRecommendations(userId) {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.aiServiceUrl}/recommendations/inventory/${userId}`));
            return response.data;
        }
        catch (error) {
            this.logger.error('Failed to get inventory recommendations', error);
            throw error;
        }
    }
    async getDemandForecast(medicineId, days = 30) {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.aiServiceUrl}/forecast/demand/${medicineId}?days=${days}`));
            return response.data;
        }
        catch (error) {
            this.logger.error('Failed to get demand forecast', error);
            throw error;
        }
    }
    async getRedistributionSuggestions() {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.aiServiceUrl}/recommendations/redistribution`));
            return response.data;
        }
        catch (error) {
            this.logger.error('Failed to get redistribution suggestions', error);
            throw error;
        }
    }
    async getStockOptimization(userId) {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.aiServiceUrl}/optimization/stock/${userId}`));
            return response.data;
        }
        catch (error) {
            this.logger.error('Failed to get stock optimization', error);
            throw error;
        }
    }
    async getSeasonalInsights(medicineId) {
        try {
            const url = medicineId
                ? `${this.aiServiceUrl}/insights/seasonal/${medicineId}`
                : `${this.aiServiceUrl}/insights/seasonal`;
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(url));
            return response.data;
        }
        catch (error) {
            this.logger.error('Failed to get seasonal insights', error);
            throw error;
        }
    }
    async triggerInventoryAnalysis(userId) {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.post(`${this.aiServiceUrl}/analysis/inventory`, { userId }));
            return response.data;
        }
        catch (error) {
            this.logger.error('Failed to trigger inventory analysis', error);
            throw error;
        }
    }
    async getAlerts(userId) {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.aiServiceUrl}/alerts/${userId}`));
            return response.data;
        }
        catch (error) {
            this.logger.error('Failed to get alerts', error);
            throw error;
        }
    }
};
exports.AiService = AiService;
exports.AiService = AiService = AiService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService,
        config_1.ConfigService])
], AiService);
//# sourceMappingURL=ai.service.js.map