import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import authRouter from './routes/auth.js'
import loansRouter from './routes/loans.js'
import repaymentsRouter from './routes/repayments.js'
import simulateRouter from './routes/simulate.js'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

app.get('/api/ping', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/auth', authRouter)
app.use('/api/loans', loansRouter)
app.use('/api/repayments', repaymentsRouter)
app.use('/api/simulate', simulateRouter)

const port = process.env.PORT || 5000

connectDB(process.env.MONGO_URI)
  .then(() => {
    app.listen(port, () => {})
  })
  .catch(() => {
    app.listen(port, () => {})
  })