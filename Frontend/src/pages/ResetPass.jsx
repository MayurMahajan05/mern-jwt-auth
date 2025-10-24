import React, { useContext, useState } from 'react'
import { assets } from '../assets/assetsFile'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/appContext';
import axios from 'axios'
import { toast } from 'react-toastify';


const ResetPass = () => {

    axios.defaults.withCredentials = true;
    const navigate = useNavigate()

    const { backendUrl, userData } = useContext(AppContext)

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [newPassword, setNewPassword] = useState('')
    const [isEmailSent, setIsEmailSent] = useState(false)
    const [otp, setOtp] = useState(0)
    const [isOtpSubmitted, setIsOtpSubmitted] = useState(false)

    const inputRefs = React.useRef([]) //this arrays holds 6 input fields which will be holding otp values.

    //when user enters otp digit into single field.
    const handleInput = (e, idx) => {
        if (e.target.value.length > 0 && idx < inputRefs.current.length - 1) {
            inputRefs.current[idx + 1].focus();
        }
    }

    //backspace functionality
    const handleKeyDown = (e, idx) => {

        if (e.key === 'Backspace' && e.target.value === '' && idx > 0) {
            inputRefs.current[idx - 1].focus();
        }
    }

    //handle copy-paste of otp.
    const handlePaste = (e, idx) => {
        const paste = e.clipboardData.getData('text')
        const pasteArray = paste.split('')
        pasteArray.forEach((char, idx) => {
            if (inputRefs.current[idx]) {
                inputRefs.current[idx].value = char;
            }
        })
    }

    const onSubmitEmail = async (e) => {
        axios.defaults.withCredentials = true;
        e.preventDefault();

        try {

            const { data } = await axios.post(backendUrl + '/api/auth/send-reset-otp', { email })
            data.success ? toast.success(data.message) : toast.error(data.message);
            data.success && setIsEmailSent(true)
        } catch (error) {
            toast.error(error.message);
        }
    }

    const onSubmitOtp = async (e) => {
        e.preventDefault()
        const otpArray = inputRefs.current.map((e) => (e.value));
        setOtp(otpArray.join(''))
        setIsOtpSubmitted(true)
    }

    const otpSubmitNewPassword = async (e) => {
        axios.defaults.withCredentials = true;
        e.preventDefault();

        try {
            const { data } = await axios.post(backendUrl + '/api/auth/reset-password', { email, otp, newPass: newPassword })
            //Earlier we were passing {newPassword } from frontend to backend, but backend was receiving 'newPass' thus misMatch was there hence , consistent nomenaculture should be followed like e.g newPass , email in both frontEnd and backend part.

            data.success ? (toast.success(data.message), navigate('/login')) : (toast.error(data.message))

        } catch (error) {
            toast.error(error.message)
        }
    }

    return (
        <div className='flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-200 to-purple-400  ' >
            <img src={assets.logo} onClick={() => navigate('/')} className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer ' alt="" />

            {/* Enter email form */}

            {!isEmailSent && <form action="" onSubmit={onSubmitEmail} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'>
                <h1 className='text-white text-2xl font-semibold text-center mb-4 ' >Reset password</h1>
                <p className='text-center mb-6 text-indigo-300 ' >Enter your registered Email ID</p>
                <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333a5c]'  >
                    <img src={assets.mail_icon} className='w-3 h-3' alt="" />
                    <input type="email" placeholder='Email ID' className='bg-transparent outline-none text-white' value={email} onChange={(e) => { setEmail(e.target.value) }} required />
                </div>

                <button className='w-full py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full mt-3  ' >Submit</button>

            </form>}

            {/* OTP input form */}

            {!isOtpSubmitted && isEmailSent &&
                <form action="" onSubmit={onSubmitOtp} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm  ' >
                    <h1 className='text-white text-2xl font-semibold text-center mb-4  ' >Reset password otp</h1>
                    <p className='text-center mb-6 text-indigo-300 ' >Enter the otp sent to your email ID</p>

                    <div className='flex justify-between mb-8 ' onPaste={handlePaste} >

                        {
                            Array(6).fill(0).map((_, idx) => (
                                <input type="text" maxLength={1} key={idx} required className='w-12 h-12 bg-[#333A5C] text-white text-center text-xl rounded-md '
                                    ref={(e) => inputRefs.current[idx] = e}
                                    onInput={(e) => handleInput(e, idx)}
                                    onKeyDown={(e) => handleKeyDown(e, idx)}
                                />
                            ))
                        }
                    </div>

                    <button className='w-full py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full ' >Submit</button>

                </form>
            }

            {/* Enter new password */}

            {   
                isEmailSent && isOtpSubmitted &&
                <form onSubmit={otpSubmitNewPassword } className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm ' >

                    <h1 className='text-white text-2xl font-semibold text-center mb-4' >New Password</h1>
                    <p className='text-center mb-6 text-indigo-300' >Enter the new password below</p>

                    <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333a5c] ' >
                        <img src={assets.lock_icon} className='w-3 h-3' alt="" />
                        <input type="password" placeholder='New Password' className='bg-transparent outline-none text-white ' value={newPassword} onChange={(e) => (setNewPassword(e.target.value))} required />
                    </div>

                    <button className='w-full py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full mt-3 ' >Submit</button>

                </form>
            }

        </div>
    )
}

export default ResetPass
