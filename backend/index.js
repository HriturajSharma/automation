import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import { connectDB } from './config/connection.js'
import { auth } from './middleware/Auth.js'
import { router as clientRouter } from './routes/Client.route.js'
import { router as userRouter } from './routes/User.router.js'

dotenv.config()
connectDB()
const app = express()
const PORT = process.env.PORT || 5000

// Middleware to parse JSON requests
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(
  cors({
    // origin: '*',
    origin: 'http://localhost:5173',
    credentials: true
  })
)
// app.use(bodyParser.json())

app.get('/health', (req, res) => {
  res.send('server is running fine')
})

app.use('/api', auth, userRouter)

//client register
app.use('/api', clientRouter)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
