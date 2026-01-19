import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import HomePage from './pages/HomePage.jsx'
import Footer from './components/Footer.jsx'


function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route  path = '/' element ={<HomePage />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
