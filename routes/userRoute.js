import express from 'express'

import { createUser, deleteUser } from '../controllers/UserController.js'


const router = express.Router()
router.post('/create',createUser)
router.delete ('/delete/:id',deleteUser)

export default router

