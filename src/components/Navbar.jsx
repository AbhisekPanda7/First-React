import React from 'react'
import Icon from '../assets/react.svg'
import '../Style/Navbar.css'

const Navbar = () => {
  return (
    <header>
      <nav>
        <img className='nav-img' src={Icon} alt="React Logo" />
        <span>React Facts</span>
      </nav>
    </header>
  )
}

export default Navbar