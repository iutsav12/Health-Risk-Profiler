import Tesseract from 'tesseract.js';
import { z } from 'zod';
import logger from '../utils/logger';
import { ParsedData, SurveyAnswers } from '../types';

const SurveySchema = z.object({
    age: z.number().or(z.string().transform(Number)).optional(),
    smoker: z.boolean().or(z.string().transform((val) => val.toLowerCase() === 'yes' || val.toLowerCase() === 'true')).optional(),
    exercise: z.string().optional(),
    diet: z.string().optional(),
});

export class OCRService {
    /**
     * Parses raw text input into structured data.
     */
    public parseText(input: any): ParsedData {
        logger.info('Parsing text input', { input });

        const normalizedInput: any = {};
        for (const key in input) {
            normalizedInput[key.toLowerCase()] = input[key];
        }

        const result = SurveySchema.safeParse(normalizedInput);

        if (!result.success) {
            logger.warn('Validation failed for text input', { errors: result.error });
            return {
                answers: {},
                missing_fields: ['invalid_format'],
                confidence: 0,
            };
        }

        const answers = result.data as SurveyAnswers;
        const missing_fields = this.identifyMissingFields(answers);

        const confidence = this.calculateConfidence(missing_fields);

        return {
            answers,
            missing_fields,
            confidence,
        };
    }

    /**
     * Performs OCR on an image buffer and parses the result.
     */
    public async parseImage(imageBuffer: Buffer): Promise<ParsedData> {
        logger.info('Starting OCR processing');
        try {
            const { data: { text } } = await Tesseract.recognize(imageBuffer, 'eng');
            logger.info('OCR completed', { text });

            const answers = this.extractFieldsFromText(text);
            const missing_fields = this.identifyMissingFields(answers);
            const confidence = this.calculateConfidence(missing_fields); // Simple confidence for now, could use Tesseract's confidence score too

            return {
                answers,
                missing_fields,
                confidence,
            };
        } catch (error) {
            logger.error('OCR failed', { error });
            throw new Error('OCR processing failed');
        }
    }

    private extractFieldsFromText(text: string): SurveyAnswers {
        const lines = text.split('\n');
        const answers: any = {};

        lines.forEach(line => {
            const parts = line.split(':');
            if (parts.length >= 2) {
                const key = parts[0].trim().toLowerCase();
                const value = parts.slice(1).join(':').trim(); // Rejoin in case value has colons

                if (key.includes('age')) answers.age = parseInt(value, 10);
                if (key.includes('smoker')) answers.smoker = value.toLowerCase() === 'yes' || value.toLowerCase() === 'true';
                if (key.includes('exercise')) answers.exercise = value;
                if (key.includes('diet')) answers.diet = value;
            }
        });

        return answers;
    }

    private identifyMissingFields(answers: SurveyAnswers): string[] {
        const requiredFields = ['age', 'smoker', 'exercise', 'diet'];
        return requiredFields.filter(field => answers[field as keyof SurveyAnswers] === undefined || answers[field as keyof SurveyAnswers] === null);
    }

    private calculateConfidence(missingFields: string[]): number {
        const totalFields = 4;
        const presentFields = totalFields - missingFields.length;
        return parseFloat((presentFields / totalFields).toFixed(2));
    }
}
