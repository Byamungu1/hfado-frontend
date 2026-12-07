import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../../assets/logo.png'
import socialMedia from './SocialMedia'

const NavLink = ({ text, to, isActive, isMobile }) => {
  return (
    <Link
      to={to}
      className={`
        ${isMobile ? 'px-2 py-2 text-xs' : 'px-3 py-3 text-sm'}
        rounded-lg font-medium transition-all duration-200
        whitespace-nowrap overflow-hidden text-ellipsis
        ${isActive
          ? 'bg-leaf-600 text-white shadow-md'
          : 'text-soil-800 hover:bg-leaf-50 hover:text-leaf-700'
        }
      `}
    >
      {text}
    </Link>
  )
}

const navItems = [
  { text: 'Home', path: '/' },
  { text: 'Produce', path: '/produce' },
  { text: 'Projects', path: '/projects' },
  { text: 'About Us', path: '/about' },
  { text: 'Contact Us', path: '/contact' }
]

const NavBar = () => {
  const location = useLocation()
  const activeItem = navItems.find(item => item.path === location.pathname)?.text || 'Home'

  return (
    <nav className="fixed z-50 bg-soil-100 backdrop-blur-sm shadow-lg
      bottom-0 left-0 right-0 border-t border-soil-200
      md:top-0 md:bottom-0 md:left-0 md:w-56 md:border-t-0 md:border-r">
      <div className="h-full flex flex-col">
        {/* Desktop Logo */}
        <div className="bg-transparent text-leaf-700 hidden md:flex shrink-0 flex-col items-center justify-center p-2 border-b border-soil-300">
          <img
            src={logo}
            alt="HFADO Logo"
            className="w-25 h-25 object-contain mb-4"
          />
          <Link to={'/donate'} className='bg-leaf-500
          text-soil-50 text-sm px-3 py-1 rounded-md cursor-default'>Donate</Link>
        </div>

        {/* Desktop Navigation - Vertical */}
        <div className="hidden md:flex flex-col flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.text}
              text={item.text}
              to={item.path}
              isActive={activeItem === item.text}
              isMobile={false}
            />
          ))}
          <p className='px-3 font-bold text-md text-soil-900'>Social media</p>
          <div className="flex px-3 mt-2 flex-row items-center gap-1">
            {socialMedia.instagram()}
            {socialMedia.facebook()}
            {socialMedia.linkedin()}
          </div>
        </div>

        {/* Mobile Navigation - Horizontal */}
        <div className="md:hidden flex items-center justify-around mb-3 h-full px-1 gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.text}
              text={item.text}
              to={item.path}
              isActive={activeItem === item.text}
              isMobile={true}
            />
          ))}
        </div>
      </div>
    </nav>
  )
}

export default NavBar