import express from 'express';
import { createProduct, getAllProducts, getProductsByCategory } from '../controllers/productControllers.js';


const router=express.Router();


router.post('/createproduct',createProduct);
router.get('/allproducts',getAllProducts);
router.get('/getproducts/:category',getProductsByCategory);

export default router;