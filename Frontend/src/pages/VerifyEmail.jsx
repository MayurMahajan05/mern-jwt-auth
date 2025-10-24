import React, { useEffect } from 'react'
import { useContext } from 'react'
import { AppContext } from '../context/appContext'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { assets } from '../assets/assetsFile';
import axios from 'axios';

const VerifyEmail = () => {

  axios.defaults.withCredentials = true;
  const navigate = useNavigate()

  const { userData , backendUrl , getUserData , isLoggedIn } = useContext(AppContext)
  const inputRefs = React.useRef([])

  const handleInput = (e,idx)=>{
    if(e.target.value.length >0 && idx < inputRefs.current.length-1  ){
      inputRefs.current[idx+1].focus();
    }
  }

  const handleKeyDown = (e,idx)=>{
      if(e.key === 'Backspace' && e.target.value === '' && idx>0  ){
        inputRefs.current[idx-1].focus();
      }
  }


  const handlePaste= (e)=>{

    const paste = e.clipboardData.getData('text')
    const pasteArray = paste.split('')
    pasteArray.forEach((char,idx)=>{
      if(inputRefs.current[idx]){
        inputRefs.current[idx].value = char;
      }
    })
  }

  const onSubmitHandler = async(e)=>{
    try {
      
      e.preventDefault()
      const otpArray = inputRefs.current.map(e => e.value)
      const otp = otpArray.join('')
      const {data} = await axios.post(backendUrl + '/api/auth/verify-account' , {otp})

      if(data.success){
        toast.success(data.message)
        getUserData()
        navigate('/')
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect( ()=>{
    if( isLoggedIn && userData && userData.isAccountVerified ){
      navigate('/')
    }
  } , [isLoggedIn,userData] )



  return (

    <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-200 to-purple-400  '  >

      <img src={assets.logo} onClick={()=> navigate('/')} alt="" className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer ' />

      <form action="" onSubmit={onSubmitHandler} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm  ' >

        <h1 className='text-white text-2xl font-semibold text-center mb-4 ' >Email verify otp</h1>
        <p className='text-center mb-6 text-indigo-300'  >Enter the 6-digit code sent to your email id.</p>

        <div className='flex justify-between mb-8' onPaste={handlePaste} >
          {
            Array(6).fill(0).map((_,idx)=>(
              <input type="text" ref={e => inputRefs.current[idx] = e} onInput={(e)=> handleInput(e,idx)} onKeyDown={(e)=>handleKeyDown(e,idx)}
              maxLength={1} key={idx} required className='w-12 h-12 bg-[#333a5c] text-white text-center text-xl rounded-md ' />
            ))
          }
        </div>

          <button className='w-full py-3 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full ' >Verify Email</button>

      </form>

    </div>
  )
}

export default VerifyEmail
