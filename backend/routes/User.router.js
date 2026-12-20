import express from 'express'
import { login, registerUser } from '../controller/User.controller.js'

export const router = express.Router()
router.post('/register', registerUser)
router.post('/login', login)
