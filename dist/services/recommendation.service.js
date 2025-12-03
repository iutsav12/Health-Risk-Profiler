"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecommendationService = void 0;
const logger_1 = __importDefault(require("../utils/logger"));
class RecommendationService {
    getRecommendations(riskProfile, riskFactors) {
        logger_1.default.info('Generating recommendations');
        const recommendations = [];
        const { factors } = riskFactors;
        if (factors.includes('smoking')) {
            recommendations.push('Quit smoking immediately. Consult a doctor for cessation programs.');
        }
        if (factors.includes('poor diet')) {
            recommendations.push('Reduce sugar and processed food intake. Increase vegetables and fruits.');
        }
        if (factors.includes('low exercise')) {
            recommendations.push('Aim for at least 30 minutes of moderate activity daily, like walking.');
        }
        if (factors.includes('age > 50')) {
            recommendations.push('Schedule regular health screenings and checkups.');
        }
        if (recommendations.length === 0) {
            recommendations.push('Maintain your healthy lifestyle!');
        }
        return {
            risk_level: riskProfile.risk_level,
            factors: factors,
            recommendations,
            status: 'ok',
        };
    }
}
exports.RecommendationService = RecommendationService;
