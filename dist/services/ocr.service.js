"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OCRService = void 0;
const tesseract_js_1 = __importDefault(require("tesseract.js"));
const zod_1 = require("zod");
const logger_1 = __importDefault(require("../utils/logger"));
// Define the schema for validation
const SurveySchema = zod_1.z.object({
    age: zod_1.z.number().or(zod_1.z.string().transform(Number)).optional(),
    smoker: zod_1.z.boolean().or(zod_1.z.string().transform((val) => val.toLowerCase() === 'yes' || val.toLowerCase() === 'true')).optional(),
    exercise: zod_1.z.string().optional(),
    diet: zod_1.z.string().optional(),
});
class OCRService {
    /**
     * Parses raw text input into structured data.
     */
    parseText(input) {
        logger_1.default.info('Parsing text input', { input });
        // Normalize keys to lowercase
        const normalizedInput = {};
        for (const key in input) {
            normalizedInput[key.toLowerCase()] = input[key];
        }
        const result = SurveySchema.safeParse(normalizedInput);
        if (!result.success) {
            logger_1.default.warn('Validation failed for text input', { errors: result.error });
            return {
                answers: {},
                missing_fields: ['invalid_format'],
                confidence: 0,
            };
        }
        const answers = result.data;
        const missing_fields = this.identifyMissingFields(answers);
        // Calculate confidence based on missing fields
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
    async parseImage(imageBuffer) {
        logger_1.default.info('Starting OCR processing');
        try {
            const { data: { text } } = await tesseract_js_1.default.recognize(imageBuffer, 'eng');
            logger_1.default.info('OCR completed', { text });
            const answers = this.extractFieldsFromText(text);
            const missing_fields = this.identifyMissingFields(answers);
            const confidence = this.calculateConfidence(missing_fields); // Simple confidence for now, could use Tesseract's confidence score too
            return {
                answers,
                missing_fields,
                confidence,
            };
        }
        catch (error) {
            logger_1.default.error('OCR failed', { error });
            throw new Error('OCR processing failed');
        }
    }
    extractFieldsFromText(text) {
        const lines = text.split('\n');
        const answers = {};
        lines.forEach(line => {
            const parts = line.split(':');
            if (parts.length >= 2) {
                const key = parts[0].trim().toLowerCase();
                const value = parts.slice(1).join(':').trim(); // Rejoin in case value has colons
                if (key.includes('age'))
                    answers.age = parseInt(value, 10);
                if (key.includes('smoker'))
                    answers.smoker = value.toLowerCase() === 'yes' || value.toLowerCase() === 'true';
                if (key.includes('exercise'))
                    answers.exercise = value;
                if (key.includes('diet'))
                    answers.diet = value;
            }
        });
        return answers;
    }
    identifyMissingFields(answers) {
        const requiredFields = ['age', 'smoker', 'exercise', 'diet'];
        return requiredFields.filter(field => answers[field] === undefined || answers[field] === null);
    }
    calculateConfidence(missingFields) {
        const totalFields = 4;
        const presentFields = totalFields - missingFields.length;
        return parseFloat((presentFields / totalFields).toFixed(2));
    }
}
exports.OCRService = OCRService;
