import React from 'react'

import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { Menu, X } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import { SignIn, useUser } from '@clerk/clerk-react'



const Layout = () => {
  const navigate = useNavigate()
  const [sidebar, setSidebar] = useState(false)
  const { user } = useUser();


  if (!user) {
    // Show SignIn page if user is not signed in
    return (
      <div className="flex items-center justify-center h-screen">
        <SignIn />
      </div>
    )
  }




  return (
    <div className='flex flex-col items-start justify-start h-screen'>

      <nav className='w-full px-8 min-h-14 flex items-center justify-between border-b border-gray-200 backdrop-blur-md bg-white/70 shadow-md'>
        <img className="w-30 h-16   cursor-pointer"
          src={assets.logo} alt=" " onClick={() => navigate('/')} />

        {
          sidebar ? <X onClick={() => setSidebar(false)} className='w-6 h-6 text-gray-600 sm:hidden' />
            : <Menu onClick={() => setSidebar(true)} className='w-6 h-6 text-gray-600 sm:hidden' />
        }
      </nav>


      <div className='flex-1 w-full flex h-[calc(100vh-64px)] bg-cover bg-center'
        style={{ backgroundImage: `url('/gradientBackground.png')` }}>
        <Sidebar sidebar={sidebar} setSidebar={setSidebar} />
        <div className='flex-1 bg-transparent'>
          <Outlet />
        </div>
      </div>


    </div>
  )

}

export default Layout


