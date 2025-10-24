import React, { useState, useContext } from 'react'
import { assets } from '../assets/assetsFile'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { AppContext } from '../context/appContext'


const SignIn = () => {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [state, setState] = useState('signup')

  const navigate = useNavigate()
  const { backendUrl, setIsLoggedIn, getUserData } = useContext(AppContext)

  // const onSubmitHandler = async (e) => {
  //   try {
  //     e.preventDefault();
  //     axios.defaults.withCredentials = true;

  //     if (state === 'signup') {
  //       const {data} = await axios.post(backendUrl + '/api/auth/register', { name, email, password })
  //       console.log(data)
  //       data.success ? (setIsLoggedIn(true), getUserData(), toast.success("SignUp Successfully"), navigate('/')) : (toast.error(data.message));
  //     } else {
  //       const {data} = await axios.post(backendUrl + '/api/auth/login', { email, password })
  //       console.log(data)
  //       data.success ? (setIsLoggedIn(true), getUserData(), toast.success('Login successfully'), navigate('/')) : (toast.error(data.message))
  //     }
  //   } catch (error) {
  //     toast.error(error.message)
  //   }
  // }
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    axios.defaults.withCredentials = true;

    try {
      if (state === 'signup') {
        const { data } = await axios.post(`${backendUrl}/api/auth/register`, { name, email, password });
        console.log(data);

        if (data.success) {
          setIsLoggedIn(true);
          try {
            await getUserData();
          } catch (err) {
            console.error("Error fetching user data:", err);
          }  // ensure user data is fetched before navigating
          toast.success("SignUp Successfully");
          navigate('/');
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(`${backendUrl}/api/auth/login`, { email, password });
        console.log(data);

        if (data.success) {
          setIsLoggedIn(true);
          try {
            await getUserData();
          } catch (err) {
            console.error("Error fetching user data:", err);
          }
          toast.success("Login Successfully");
          navigate('/');
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };


  return (
    <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-200 to-purple-400 ' >
      <img src={assets.logo} onClick={() => navigate('/')} className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer ' alt="" />

      <div className='bg-slate-900 p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 text-sm ' >



        <h2 className='text-3xl font-semibold text-white text-center mb-3  ' >{state === 'signup' ? 'Create Account' : 'Sign In'}</h2>
        <p className='text-center text-sm mb-6 ' >{state === 'signup' ? 'create your account' : 'login to your account'}</p>

        <form onSubmit={onSubmitHandler} >
          {
            state === 'signup' &&
            (
              <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C] ' >
                <img src={assets.person_icon} alt="" />
                <input type="text" onChange={(e) => setName(e.target.value)} value={name} className='bg-transparent outline-none' placeholder='Full Name' required />
              </div>
            )
          }

          {/* email field */}
          <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C] ' >
            <img src={assets.mail_icon} alt="" />
            <input type="text" onChange={(e) => setEmail(e.target.value)} value={email} className='bg-transparent outline-none' placeholder='Email ID' required />
          </div>

          {/* password field */}
          <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C] ' >
            <img src={assets.person_icon} alt="" />
            <input type="password" onChange={(e) => setPassword(e.target.value)} value={password} className='bg-transparent outline-none' placeholder='Password' required />
          </div>

          <p className='mb-4 text-indigo-500 cursor-pointer' onClick={() => navigate('/reset-password')} >Forgot password</p>

          <button type='submit' className='w-full py-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900 text-white font-medium  ' >{state}</button>

          {
            state === 'signup' ? (
              <p className='text-gray-400 text-center text-xs mt-4 ' >
                Already have an account ? {' '} <span className='text-blue-400 cursor-pointer underline' onClick={() => setState('signin')} >Sign In</span>
              </p>
            ) : (
              <p className='text-gray-400 text-center text-xs mt-4 ' >
                Don't have an account ? {' '} <span className='text-blue-400 cursor-pointer underline' onClick={() => setState('signup')} >Sign Up</span>
              </p>
            )
          }


        </form>
      </div>

    </div>
  )
}

export default SignIn

