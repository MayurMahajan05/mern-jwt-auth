import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import userModel from '../models/userModel.js'
import transporter from '../config/nodemailer.js'
import {EMAIL_VERIFY_TEMPLATE , PASSWORD_RESET_TEMPLATE} from './emailTemplates.js'

export const register = async (req, res) => {

    const { name, email, password } = req.body;

    // check if any credential is missing.
    if (!name || !email || !password) {
        return res.json({ success: false, message: "Missing credentials" })
    }
    try {
        //check if he's existing user or not.
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.json({ success: false, message: "User Already exists" });
        }

        //create hashed password for new user.
        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = new userModel({ name, email, password: hashedPassword });
        await newUser.save();

        //Generate token using userId and email
        const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET_KEY, { expiresIn: '7d' });

        //token is passed throgh cookies
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000 //ms unit
        })

        //sending welcome email.
        const mailOptions = {
            from: process.env.SENDERS_MAIL,
            to: email,
            subject: "Welcome to Mern_custom_auth",
            text: `Welcome to mern_custom_auth website. your account has been created with email id : ${email}`
        }

        await transporter.sendMail(mailOptions)
        return res.json({ success: true, message: "User Created" });
    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}

export const login = async (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.json({ success: false, message: "Insufficient Credentials" })
    }

    try {

        //find user
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: "User doesn't exist !" })
        }

        // password matching.
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.json({ success: false, message: "Invalid Password" })
        }

        //create token for user
        const token = await jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, { expiresIn: '7d' })

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.json({ success: true, message: "Logged In Successfully." })

    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}

export const logout = async (req, res) => {
    try {

        //user has active cookies , we just need to clear those cookies to terminate his session.
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        })

        return res.json({ success: true, message: 'Logged Out' })

    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}


//send acc verify otp to the user. user is already logged in so we will utilize his active token.

export const sendVerifyOtp = async (req, res) => {
    try {
        const { id: userId } = req.user;

        const user = await userModel.findById(userId); // using req.user to store authenticated user data is good practice compared to manipulating req.body 

        if (user.isAccountVerified) {
            return res.json({ success: false, message: "user already verified !" })
        }

        const otp = String(Math.floor(100000 + Math.random() * 900000));
        user.verifyOtp = otp;
        user.verifyOtpExpireAt = Date.now() + 24 * 60 * 60 * 1000
        await user.save();

        const mailOptions = {
            from: process.env.SENDERS_MAIL,
            to: user.email,
            subject: "Mern_Custom_auth account verification otp",
            html: EMAIL_VERIFY_TEMPLATE.replace('{{otp}}', otp).replace('{{email}}', user.email)
        }

        await transporter.sendMail(mailOptions);
        res.json({ success: true, message: "otp sent to user's email ! " })

    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}

export const verifyAccount = async(req,res)=>{

        const {id:userId} = req.user;
        const {otp} = req.body;

        if(!userId || !otp){
            return res.json({success:false , message:"Missing details otp , userId"})
        }

    try {

        const user = await userModel.findById(userId)
        if(!user){
            return res.json({success:false , message:"User not found"})
        }

        if( user.verifyOtp === "" || user.verifyOtp !== otp){
            return res.json({success:false , message:"Invalid otp"})
        }

        if(user.verifyOtpExpireAt < Date.now()){
            return res.json({success:false , message:" OTP expired "})
        }

        user.isAccountVerified = true;
        user.verifyOtp = "";
        user.verifyOtpExpireAt = 0;
        await user.save();

        const mailOptions = {
            from: process.env.SENDERS_MAIL,
            to: user.email,
            subject: "Mern_Custom_auth account verified successfully",
            text: `Your mern_custom_auth account is successfully verified using email : ${user.email} `
        }

        await transporter.sendMail(mailOptions)
        return res.json({success:true , message:"Email Verified"})

    } catch (error) {
        return res.json({success:false , message:error.message})
    }
}


export const isAuthenticated = async(req,res)=>{
    try {
        return res.json({success:true , message:"User is Authenticated"})
    } catch (error) {
        return res.json({success:false , message:error.message})
    }
}


// reset password request

export const resetPassOtp = async(req,res)=>{
    const {email} = req.body;

    if(!email){
        return res.json({success:false , message:"Please enter email id"})
    }

    try {
        const user = await userModel.findOne({email})
        if(!user){
            return res.json({success:false ,message:"user doesn't exist"})
        }

        const otp = String(Math.floor(100000+Math.random()*900000))

        user.resetOtp = otp
        user.resetOtpExpireAt = Date.now() + 15*60*1000;

        await user.save()

        const mailOptions = {
            from: process.env.SENDERS_MAIL,
            to: email,
            subject: "Password reset otp",
            html: PASSWORD_RESET_TEMPLATE.replace('{{otp}}' , otp).replace('{{email}}' , email)
        }

        await transporter.sendMail(mailOptions)
        return res.json({success:true , message:"otp sent for password reset"})

    } catch (error) {
        return res.json({success:false , message:error.message})
    }
}

export const resetPass = async(req,res)=>{
    const {email , otp , newPass} = req.body;

    if(!email || !otp || !newPass){
        return res.json({success:false , message:"Insufficient details"})
    }

    try {
        const user = await userModel.findOne({email})
        if(!user){
            return res.json({success:false ,message:"Invalid details"})
        }

        if(user.resetOtp === "" || user.resetOtp !== otp){
            return res.json({success:false , message:"Invalid otp"})
        }

        if(user.resetOtpExpireAt < Date.now()){
            return res.json({success:false , message:"otp expired"})
        }

        const hashPass = await bcrypt.hash(newPass , 10);
        user.password = hashPass
        user.resetOtp = ""
        user.resetOtpExpireAt = 0

        await user.save()

        return res.json({success:true , message:"Password reset done"})

    } catch (error) {
       return res.json({success:false , message:error.message})
    }
}


