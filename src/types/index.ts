export interface SurveyAnswers {
    age?: number;
    smoker?: boolean;
    exercise?: string;
    diet?: string;
    [key: string]: any;
}

export interface ParsedData {
    answers: SurveyAnswers;
    missing_fields: string[];
    confidence: number;
}

export interface RiskFactors {
    factors: string[];
    confidence: number;
}

export interface RiskProfile {
    risk_level: 'low' | 'medium' | 'high' | 'unknown';
    score: number;
    rationale: string[];
}

export interface RecommendationOutput {
    risk_level: string;
    factors: string[];
    recommendations: string[];
    status: 'ok' | 'incomplete_profile';
}
