import { useState } from 'react'
import { NavLink } from 'react-router-dom'

// Flowbite navbar converted to JSX; <a href> replaced by <NavLink to> (no page reload)
function Navbar() {
  const [open, setOpen] = useState(false)
  const link = ({ isActive }) =>
    'block py-2 px-3 rounded md:p-0 ' + (isActive ? 'text-[#439da5] font-semibold' : 'text-gray-700 hover:text-[#439da5]')
  return (
    <nav className="bg-white w-full z-20 top-0 border-b border-gray-200 sticky">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <NavLink to="/" className="flex items-center space-x-3">
          <span className="w-9 h-9 rounded-full bg-[#439da5] text-white grid place-items-center font-bold">+</span>
          <span className="self-center text-xl font-semibold whitespace-nowrap">Madrasty Clinic</span>
        </NavLink>
        <button onClick={() => setOpen(!open)} type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100" aria-controls="navbar-default" aria-expanded={open}>
          <span className="sr-only">Open main menu</span>
          <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M5 7h14M5 12h14M5 17h14" /></svg>
        </button>
        <div className={(open ? '' : 'hidden ') + 'w-full md:block md:w-auto'} id="navbar-default">
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 md:flex-row md:space-x-8 md:mt-0">
            <li><NavLink to="/" end className={link}>Home</NavLink></li>
            <li><NavLink to="/about" className={link}>About</NavLink></li>
            <li><NavLink to="/download" className={link}>Download</NavLink></li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
export default Navbar
