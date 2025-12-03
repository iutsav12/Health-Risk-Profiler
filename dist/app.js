"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const health_routes_1 = __importDefault(require("./routes/health.routes"));
const metrics_1 = require("./middleware/metrics");
const logger_1 = __importDefault(require("./utils/logger"));
const app = (0, express_1.default)();
// Middleware
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(metrics_1.metricsMiddleware);
// Routes
app.use('/api', health_routes_1.default);
app.get('/metrics', metrics_1.metricsEndpoint);
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'UP' });
});
// Error handling middleware
app.use((err, req, res, next) => {
    logger_1.default.error('Unhandled error', { error: err });
    res.status(500).json({ error: 'Internal Server Error' });
});
exports.default = app;
