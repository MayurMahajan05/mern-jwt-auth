import express from 'express'
import {isAuthenticated, login, logout, register, resetPass, resetPassOtp, sendVerifyOtp, verifyAccount} from '../controllers/authControllers.js'
import userAuth from '../middlewares/userAuth.js'

const authRouter = express.Router()

authRouter.post('/register' , register )
authRouter.post('/login' , login )
authRouter.post('/logout' , logout )
authRouter.post('/send-verify-otp' , userAuth,  sendVerifyOtp )
authRouter.post('/verify-account' , userAuth,  verifyAccount )
authRouter.get('/is-auth' , userAuth,  isAuthenticated )
authRouter.post('/send-reset-otp' , resetPassOtp)
authRouter.post('/send-password' , resetPass);


export default authRouter