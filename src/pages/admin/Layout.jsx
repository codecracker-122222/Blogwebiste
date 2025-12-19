import React from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { assets } from '../../assets/assets'
import Sidebar from './Sidebar'

const Layout = () => {
  const navigate = useNavigate()

  const logout = () => {
    navigate('/')
  }

  return (
    <>
      <div className='flex items-center justify-between py-2 h-[100px] px-4 sm:px-12 border-b border-gray-200'>
        <img
          src={assets.logo}
          alt="Logo"
          className='w-32 sm:w-20 cursor-pointer'
          onClick={() => navigate('/')}
        />
        <button
          onClick={logout}
          className='text-sm px-8 py-2 bg-primary text-white rounded-full'
        >
          Logout
        </button>
      </div>

      <div className='flex h-[calc(100vh-100px)]'>
        <Sidebar />
        <div className="flex-1 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </>
  )
}

export default Layout
