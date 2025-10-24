import React from 'react'
import {Route , Routes} from 'react-router-dom'
import SignIn from './pages/signIn'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import VerifyEmail from './pages/VerifyEmail'
import ResetPass from './pages/ResetPass'
import {ToastContainer} from 'react-toastify'

const App = () => {
  return (
    <div >
      <ToastContainer/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/login' element={<SignIn/>} />
        <Route path='/verify-email' element={<VerifyEmail/>} />
        <Route path='/reset-password' element={<ResetPass/>} />
      </Routes>
     
      
    </div>
  )
}

export default App
