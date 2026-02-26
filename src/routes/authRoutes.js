import express from 'express';
import authController from '../controllers/authController.js';
import { verifyToken, verifyRole } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/login', authController.login);
router.post('/register', authController.register);

// Protected routes
router.get(
    '/dashboard',
    verifyToken,
    verifyRole(['standard', 'admin']),
    authController.dashboard
);

router.get(
    '/admin',
    verifyToken,
    verifyRole(['admin']),
    authController.adminRoute
);

export default router;