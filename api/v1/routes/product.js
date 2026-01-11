//const express=require('express');
const router=require('express').Router();// יצירת אובייקט של ראוטר
//const productController=require('../controllers/product');//ייבוא של המודול של קונטרולר המוצר
const {getAllProducts,getProductById,addProduct,deleteProductById,updateProductById}=require('../controllers/product');
//const router=express.Router();// יצירת אובייקט של ראוטר
router.get('/',getAllProducts); // הגדרת ניתוב לבקשה שיטת גט לנתיב /product
router.get('/:id',getProductById); 
//router.post('/',addProduct); // 
router.put('/:id',updateProductById); 
router.delete('/:id',deleteProductById); 


module.exports=router;