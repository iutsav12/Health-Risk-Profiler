import { ParsedData, RiskFactors } from '../types';
import logger from '../utils/logger';

export class FactorService {
    public extractFactors(data: ParsedData): RiskFactors {
        logger.info('Extracting factors from parsed data');
        const factors: string[] = [];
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

        logger.info('Factors extracted', { factors });

        return {
            factors,
            confidence: 0.9, // Static confidence for rule-based extraction
        };
    }
}
