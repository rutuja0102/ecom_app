const express = require('express');
const productModel = require('../models/ProductModel');
const slugify = require('slugify');
const formidable = require('formidable');
const router = express.Router();
const { isAdmin, requireSignIn } = require('../middleware/authMiddleware.js');
const { createProductController, getAllProductsController, getSingleProductController, getProductPhotoController, deleteProductController, updateProductController, searchProductController, filterProductsController } = require('../controllers/productController.js');
const ExpressFormidable = require('express-formidable');

router.post('/create-product', requireSignIn, isAdmin, ExpressFormidable(), createProductController);
router.get('/all-products', getAllProductsController);
router.get('/single-product/:slug', getSingleProductController);
router.get('/product-photo/:pid', getProductPhotoController);
router.delete('/delete-product/:pid', requireSignIn, isAdmin, deleteProductController);
router.put('/update-product/:pid', requireSignIn, isAdmin, ExpressFormidable(), updateProductController);
router.post('/filter-product', filterProductsController);
router.get('/search-product/:key', searchProductController)

module.exports = router;
// 698219c381762f4bba1a2b07