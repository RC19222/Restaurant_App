import React from 'react'
import Header from '../../components/layouts/Header'
import Footer from '../../components/layouts/Footer'
function Layout({ children }) {
  return (
   <>
   <Header/>
    {children}
    <Footer/>
   
   </>
  )
}

export default Layout