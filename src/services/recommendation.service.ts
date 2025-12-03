import { RiskProfile, RiskFactors, RecommendationOutput } from '../types';
import logger from '../utils/logger';

export class RecommendationService {
    public getRecommendations(riskProfile: RiskProfile, riskFactors: RiskFactors): RecommendationOutput {
        logger.info('Generating recommendations');
        const recommendations: string[] = [];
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
