import { Router } from 'express';
import multer from 'multer';
import { HealthController } from '../controllers/health.controller';

const router = Router();
const healthController = new HealthController();

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

router.post('/analyze', upload.single('file'), (req, res) => healthController.analyze(req, res));

export default router;
