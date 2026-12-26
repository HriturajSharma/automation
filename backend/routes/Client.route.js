import express from 'express'
import { clientRegister } from '../controller/Client.controller.js'
export const router = express.Router()
router.post('/client/register', clientRegister)