import React from 'react'
import Novbar from './components/Novbar'
import Footer from './components/Footer'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <>
    <Novbar/>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default Layout