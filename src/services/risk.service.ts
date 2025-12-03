import { RiskFactors, RiskProfile } from '../types';
import logger from '../utils/logger';

export class RiskService {
    public calculateRisk(riskFactors: RiskFactors): RiskProfile {
        logger.info('Calculating risk profile');
        const { factors } = riskFactors;
        let score = 0;
        const rationale: string[] = [];

        factors.forEach(factor => {
            switch (factor) {
                case 'smoking':
                    score += 30;
                    rationale.push('Smoking significantly increases health risks.');
                    break;
                case 'poor diet':
                    score += 20;
                    rationale.push('High sugar/fat diet contributes to metabolic risks.');
                    break;
                case 'low exercise':
                    score += 15;
                    rationale.push('Sedentary lifestyle increases cardiovascular risk.');
                    break;
                case 'age > 50':
                    score += 10;
                    rationale.push('Age is a non-modifiable risk factor.');
                    break;
                default:
                    score += 5;
                    rationale.push(`Factor '${factor}' contributes to risk.`);
            }
        });

        let risk_level: RiskProfile['risk_level'] = 'low';
        if (score >= 60) risk_level = 'high';
        else if (score >= 30) risk_level = 'medium';

        logger.info('Risk calculated', { score, risk_level });

        return {
            risk_level,
            score,
            rationale,
        };
    }
}
