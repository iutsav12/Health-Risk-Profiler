"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HealthController = void 0;
const ocr_service_1 = require("../services/ocr.service");
const factor_service_1 = require("../services/factor.service");
const risk_service_1 = require("../services/risk.service");
const recommendation_service_1 = require("../services/recommendation.service");
const logger_1 = __importDefault(require("../utils/logger"));
const ocrService = new ocr_service_1.OCRService();
const factorService = new factor_service_1.FactorService();
const riskService = new risk_service_1.RiskService();
const recommendationService = new recommendation_service_1.RecommendationService();
class HealthController {
    async analyze(req, req) {
        try {
            logger_1.default.info('Received analysis request');
            let parsedData;
            // Handle File Upload (Image) or JSON Body
            if (req.file) {
                logger_1.default.info('Processing image file');
                parsedData = await ocrService.parseImage(req.file.buffer);
            }
            else if (req.body && Object.keys(req.body).length > 0) {
                logger_1.default.info('Processing JSON body');
                parsedData = ocrService.parseText(req.body);
            }
            else {
                req.status(400).json({ error: 'No input provided. Send JSON body or image file.' });
                return;
            }
            // Guardrail: Check for incomplete profile
            if (parsedData.missing_fields.length > 2) { // Example threshold
                req.status(422).json({
                    status: 'incomplete_profile',
                    reason: '>50% fields missing',
                    missing_fields: parsedData.missing_fields,
                    confidence: parsedData.confidence
                });
                return;
            }
            const factors = factorService.extractFactors(parsedData);
            const riskProfile = riskService.calculateRisk(factors);
            const recommendations = recommendationService.getRecommendations(riskProfile, factors);
            req.status(200).json({
                ...recommendations,
                parsed_data: parsedData // Optional: Include parsed data for debugging/verification
            });
        }
        catch (error) {
            logger_1.default.error('Error in analysis pipeline', { error });
            req.status(500).json({ error: 'Internal Server Error' });
        }
    }
}
exports.HealthController = HealthController;
