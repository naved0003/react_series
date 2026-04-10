import React from 'react'
import Header from '../componants/header/Navbar';
import Footer from '../componants/footer/footer';
import { Outlet } from 'react-router';

const Root = () => {
  return (
    <>
        <Header/>
    
        <Outlet/>
        
        <Footer/>
    </>
  )
}

export default Root;