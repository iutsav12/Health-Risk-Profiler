import { Request, Response } from 'express';
import { OCRService } from '../services/ocr.service';
import { FactorService } from '../services/factor.service';
import { RiskService } from '../services/risk.service';
import { RecommendationService } from '../services/recommendation.service';
import logger from '../utils/logger';

const ocrService = new OCRService();
const factorService = new FactorService();
const riskService = new RiskService();
const recommendationService = new RecommendationService();

export class HealthController {
    public async analyze(req: Request, res: Response): Promise<void> {
        try {
            logger.info('Received analysis request');
            let parsedData;

            // Handle File Upload (Image) or JSON Body
            if (req.file) {
                logger.info('Processing image file');
                parsedData = await ocrService.parseImage(req.file.buffer);
            } else if (req.body && Object.keys(req.body).length > 0) {
                logger.info('Processing JSON body');
                parsedData = ocrService.parseText(req.body);
            } else {
                res.status(400).json({ error: 'No input provided. Send JSON body or image file.' });
                return;
            }

            // Guardrail: Check for incomplete profile
            if (parsedData.missing_fields.length > 2) { // Example threshold
                res.status(422).json({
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

            res.status(200).json({
                ...recommendations,
                parsed_data: parsedData
            });

        } catch (error) {
            logger.error('Error in analysis pipeline', { error });
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
}

