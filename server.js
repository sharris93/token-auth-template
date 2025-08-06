import express from 'express'
import 'dotenv/config'
import morgan from 'morgan'
import mongoose from 'mongoose'

// Middlware
import notFoundHandler from './middleware/notFoundHandler.js'
import errorHandler from './middleware/errorHandler.js'
import verifyToken from './middleware/verifyToken.js'

// Routers
import userRouter from './controllers/users.js'

const app = express()
const port = process.env.PORT || 3000

// * Middleware
app.use(express.json())
app.use(morgan('dev'))

// * Routes

// Protected route example (useable for any routes you want to ensure authentication)
app.get('/protected-route', verifyToken, (req, res, next) => {
  return res.json({ message: 'HIT PROTECTED ROUTE' })
})

app.use('/api/auth', userRouter)

// Error handler routes
app.use(notFoundHandler)

app.use(errorHandler)

const startServers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('🔒 Database connected')
    app.listen(port, () => console.log(`🚀 Server running on port ${port}`))
  } catch (error) {
    console.log(error)
  }
}
startServers()