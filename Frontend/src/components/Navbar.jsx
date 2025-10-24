import React, { useState } from 'react'
import { assets } from '../assets/assetsFile'
import { useContext } from 'react'
import { AppContext } from '../context/appContext'
import { useNavigate } from 'react-router-dom'
import {toast} from 'react-toastify'
import axios from 'axios'

const Navbar = () => {


  axios.defaults.withCredentials = true;
  

  const { isLoggedIn , setIsLoggedIn , userData , setUserData , backendUrl } = useContext(AppContext)
  const navigate = useNavigate()

  const sendVerificationOtp = async()=>{
    try {
      
      axios.defaults.withCredentials = true;
      const {data} = await axios.post(backendUrl + '/api/auth/send-verify-otp')

      if(data.success){
        navigate('/verify-email')
        toast.success(data.message)
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const logout = async() =>{
    try {
      axios.defaults.withCredentials = true;
      const {data} = await axios.post(backendUrl + '/api/auth/logout')

      if(data.success){
        setUserData(null)
        setIsLoggedIn(false)
        navigate('/')
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (

    <nav className='w-full flex flex-row items-center justify-between p-4 sm:p-6 sm:px-24 border border-gray-300 absolute top-0 ' >
      <img src={assets.logo} alt="website-logo" className='w-28 sm:w-32' />

      {
        isLoggedIn && userData ? (
          <div className='flex flex-row items-center justify-center rounded-full relative text-white bg-black w-8 h-8 group transition-all' >
             {userData.name[0].toUpperCase()}      
            <div className='hidden group-hover:block absolute text-black rounded top-0 right-0 z-10 pt-10'>
              <ul className=' list-none m-0 p-2 bg-gray-100 text-sm ' >
                { !userData.isAuthenticated && !userData.isAccountVerified && <li onClick={()=>sendVerificationOtp()} className='py-1 px-2 hover:bg-gray-200 cursor-pointer' >Verify email</li> }
                
                <li onClick={()=> logout()} className='py-1 px-2 hover:bg-gray-200 cursor-pointer pr-10' >Logout</li>
              </ul>
              </div>        
          </div>
        ) : (
          <div onClick={()=> navigate('/login')}
           className='flex flex-row py-2 px-6 border border-gray-500 text-gray-800 hover:bg-gray-100 transition-all rounded-full items-center justify-between gap-2 group ' >
            Sign In
            <img
              src={assets.arrow_icon}
              alt="arrow-icon"
              className=' transform transition duration-300 group-hover:translate-x-1 ease-in-out  ' />
          </div>
        )
      }

    </nav>
  )
}

export default Navbar
