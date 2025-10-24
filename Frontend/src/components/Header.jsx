import React, { useState } from 'react'
import { useContext } from 'react'
import { AppContext } from '../context/appContext'
import { assets } from '../assets/assetsFile'


const Header = () => {

    const {userData} = useContext(AppContext)

  return (
    <div className='flex flex-col items-center  gap-2  ' >

        <img src={assets.header_img} className='w-36 h-36 rounded-full mb-6 ' alt="" />
        <h1 className='flex flex-row items-center text-xl sm:text-3xl font-medium mb-2 gap-2 ' >Hey , {userData ? userData.name : 'Developer'}! <img src={assets.hand_wave} className=' w-8 aspect-square' alt="" /> </h1>
        <h2 className='text-3xl sm:text-5xl font-semibold mb-4  '>Welcome to mern-auth system</h2>
        <p>let's start with a quick product tour and we will have you up and running in no time!</p>
        
        <button className='rounded-full px-8 py-2.5 hover:bg-gray-100 transition-all border border-gray-500 ' >Get Started</button>
    </div>
  )
}

export default Header
