import express from 'express'
import { addCategory, deleteCategory, getCategory, updateCategory } from '../controllers/categoryController.js'
import { isLogged } from '../middleware/isLoggedIn.js'
import { isAdmin } from '../middleware/isAdmin.js'



const router= express.Router()

router.post('/addCategory',isLogged,isAdmin,addCategory)
router.get('/getCategory',getCategory)
router.put('/updateCategory/:id',isLogged,isAdmin,updateCategory)
router.delete('/deleteCategory/:id',isLogged,isAdmin,deleteCategory)


export default router