"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FactorService = void 0;
const logger_1 = __importDefault(require("../utils/logger"));
class FactorService {
    extractFactors(data) {
        logger_1.default.info('Extracting factors from parsed data');
        const factors = [];
        const { answers } = data;
        if (answers.smoker) {
            factors.push('smoking');
        }
        if (answers.diet) {
            const diet = answers.diet.toLowerCase();
            if (diet.includes('sugar') || diet.includes('fat') || diet.includes('processed')) {
                factors.push('poor diet');
            }
        }
        if (answers.exercise) {
            const exercise = answers.exercise.toLowerCase();
            if (exercise.includes('rarely') || exercise.includes('never') || exercise.includes('none')) {
                factors.push('low exercise');
            }
        }
        // Age factor
        if (answers.age && answers.age > 50) {
            factors.push('age > 50');
        }
        logger_1.default.info('Factors extracted', { factors });
        return {
            factors,
            confidence: 0.9, // Static confidence for rule-based extraction
        };
    }
}
exports.FactorService = FactorService;
