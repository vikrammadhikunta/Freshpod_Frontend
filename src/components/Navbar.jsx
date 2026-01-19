import React from 'react'
import FreshpodLogo from '../assets/Freshpodlogo.png'

const Navbar = () => {
  return (
    <nav
      className="flex items-center justify-between px-6 h-14"
      style={{ backgroundColor: 'rgba(25, 35, 24, 1)' }}
    >
      {/* Logo */}
      <div className="flex items-center">
        <img
          src={FreshpodLogo}
          alt="Freshpod Logo"
          className="h-10 w-auto object-contain"
        />
      </div>

      {/* Brand Text (optional) */}
      <span className="text-white text-sm font-medium tracking-wide">
        FreshPod India
      </span>
    </nav>
  )
}

export default Navbar
