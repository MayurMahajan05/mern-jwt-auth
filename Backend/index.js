import express from 'express'
import cookieParser from 'cookie-parser'
import 'dotenv/config'
import cors from 'cors'
import connectDB from './config/db.js'
import authRouter from './routes/authRoutes.js'
import userRouter from './routes/userRoutes.js'

const app = express()
const PORT = process.env.PORT || 8000;
const allowedOrigins = ['http://localhost:5173'] //multiple origins allowed

//middlewares
app.use(express.json())
app.use(cookieParser())

// app.use(cors({origin:allowedOrigins , credentials:true}))
app.use(cors({origin:allowedOrigins , credentials: true}));

connectDB()

//routes
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter)

app.get('/', (req, res) => {
  res.end("Home Page");
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
})

