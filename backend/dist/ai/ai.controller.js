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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiController = void 0;
const common_1 = require("@nestjs/common");
const ai_service_1 = require("./ai.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
let AiController = class AiController {
    constructor(aiService) {
        this.aiService = aiService;
    }
    getInventoryRecommendations(req) {
        return this.aiService.getInventoryRecommendations(req.user.id);
    }
    getDemandForecast(medicineId, days) {
        return this.aiService.getDemandForecast(medicineId, days);
    }
    getRedistributionSuggestions() {
        return this.aiService.getRedistributionSuggestions();
    }
    getStockOptimization(req) {
        return this.aiService.getStockOptimization(req.user.id);
    }
    getSeasonalInsights(medicineId) {
        return this.aiService.getSeasonalInsights(medicineId);
    }
    triggerInventoryAnalysis(req) {
        return this.aiService.triggerInventoryAnalysis(req.user.id);
    }
    getAlerts(req) {
        return this.aiService.getAlerts(req.user.id);
    }
};
exports.AiController = AiController;
__decorate([
    (0, common_1.Get)('recommendations/inventory'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AiController.prototype, "getInventoryRecommendations", null);
__decorate([
    (0, common_1.Get)('forecast/demand/:medicineId'),
    __param(0, (0, common_1.Param)('medicineId')),
    __param(1, (0, common_1.Query)('days')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", void 0)
], AiController.prototype, "getDemandForecast", null);
__decorate([
    (0, common_1.Get)('recommendations/redistribution'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AiController.prototype, "getRedistributionSuggestions", null);
__decorate([
    (0, common_1.Get)('optimization/stock'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AiController.prototype, "getStockOptimization", null);
__decorate([
    (0, common_1.Get)('insights/seasonal'),
    __param(0, (0, common_1.Query)('medicineId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AiController.prototype, "getSeasonalInsights", null);
__decorate([
    (0, common_1.Post)('analysis/inventory'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AiController.prototype, "triggerInventoryAnalysis", null);
__decorate([
    (0, common_1.Get)('alerts'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AiController.prototype, "getAlerts", null);
exports.AiController = AiController = __decorate([
    (0, common_1.Controller)('ai'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [ai_service_1.AiService])
], AiController);
//# sourceMappingURL=ai.controller.js.map