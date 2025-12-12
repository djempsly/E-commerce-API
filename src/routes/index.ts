import { Router } from 'express';
import authRoutes from './authRoutes';
import userRoutes from './userRoutes';
import categoryRoutes from './categoryRoutes'; 
import productRoutes from './productRoutes'
import cartRoutes from './cartRoutes';
import addressRoutes from './addressRoutes'; 
import orderRoutes from './orderRoutes'; 





const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/categories', categoryRoutes); 
router.use('/products', productRoutes); 
router.use('/cart', cartRoutes); 
router.use('/addresses', addressRoutes); 
router.use('/orders', orderRoutes); 


export default router;

