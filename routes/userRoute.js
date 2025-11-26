import express from 'express'
import { createUser, deleteUser, hello, postUser } from '../controllers/usercontroller.js'


const router = express.Router()


router.get('/helloUser',hello)


router.post('/create',createUser)
router.post ('/generate',postUser)


// router.put ("")
router.delete ('/delete/:id',deleteUser)
export default router

