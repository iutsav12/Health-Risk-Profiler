"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const multer_1 = __importDefault(require("multer"));
const health_controller_1 = require("../controllers/health.controller");
const router = (0, express_1.Router)();
const healthController = new health_controller_1.HealthController();
// Configure Multer for memory storage (files held in buffer)
const upload = (0, multer_1.default)({
    storage: multer_1.default.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});
router.post('/analyze', upload.single('file'), (req, res) => healthController.analyze(req, res));
exports.default = router;
