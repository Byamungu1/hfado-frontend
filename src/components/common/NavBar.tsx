import { useState } from 'react'

const NavLink = ({ text, onClick, isActive, isMobile }) => {
  return (
    <button
      onClick={onClick}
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
    </button>
  )
}

const navItems = [
  'Home',
  'Produce',
  'Projects',
  'About Us',
  'Contact Us'
]

const NavBar = () => {
  const [activeItem, setActiveItem] = useState('Home')

  return (
    <nav className="fixed z-50 bg-soil-100 backdrop-blur-sm shadow-lg
      bottom-0 left-0 right-0 border-t border-soil-200
      md:top-0 md:bottom-0 md:left-0 md:w-56 md:border-t-0 md:border-r">
      <div className="h-full flex flex-col">
        {/* Desktop Logo */}
        <div className="bg-transparent text-leaf-700 hidden md:flex shrink-0 items-center justify-center p-6 border-b border-soil-300">
          <h1 className="text-2xl font-bold text-leaf-700!">
            HFADO
          </h1>
        </div>

        {/* Desktop Navigation - Vertical */}
        <div className="hidden md:flex flex-col flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item}
              text={item}
              isActive={activeItem === item}
              onClick={() => setActiveItem(item)}
              isMobile={false}
            />
          ))}
        </div>

        {/* Mobile Navigation - Horizontal */}
        <div className="md:hidden flex items-center justify-around mb-3 h-full px-1 gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item}
              text={item}
              isActive={activeItem === item}
              onClick={() => setActiveItem(item)}
              isMobile={true}
            />
          ))}
        </div>
      </div>
    </nav>
  )
}

export default NavBar