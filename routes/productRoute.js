import express from 'express'

import { createProduct, deleteProduct, getProduct, getProductById, updateProduct } from '../controllers/productController.js'
import { upload } from '../config/cloudinary.js'
import { isLogged } from '../middleware/isLoggedIn.js'
// import { upload } from '../middleware/multer.js'


const router=express.Router()
router.post('/create', upload.single('image'),createProduct)
router.get('/getProduct',isLogged,getProduct)
router.put('/updateProduct/:id',updateProduct)
router.delete('/deleteProduct/id',deleteProduct)
router.get('/getbyid/:id', getProductById)




export default router