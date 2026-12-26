import express from 'express'
import { login, registerUser } from '../controller/User.controller.js'
// import {clientModel} from '../model/Client.model.js'

export const router = express.Router()
router.post('/register', registerUser)
router.post('/login', login)



// client registration route
