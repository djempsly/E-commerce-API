import { Router } from 'express';
import { createOrder, getMyOrders, getOrderById } from '../controllers/orderController';
import { authenticate } from '../middleware/authMiddleware';

const router = Router();

router.post('/', authenticate, createOrder); // Checkout
router.get('/', authenticate, getMyOrders);  // Historial
router.get('/:id', authenticate, getOrderById); // Detalle

export default router;