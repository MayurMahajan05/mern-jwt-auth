import React from 'react'
import Navbar from '../components/Navbar'
import Header from '../components/Header'

const Home = () => {
  return (
    <div className='flex flex-col min-h-screen bg-gray-50 ' >
      <Navbar/>
      <main className='flex flex-col items-center justify-center p-6 flex-1  ' >
        <Header/>
      </main>
    </div>
  )
}

export default Home
