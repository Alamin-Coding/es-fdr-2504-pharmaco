import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../components/protected/Navbar'

const ProtectedLayout = () => {
  return (
    <>
    <Navbar/>
    <Outlet/>
    </>
  )
}

export default ProtectedLayout