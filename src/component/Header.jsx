import React from 'react'
import Icon from "../assets/react.svg"



export const Header = () => {
  return (
      <header className='header'>
      <img src={Icon} alt="React-icon" className='nav-logo' />
       <div className='logo-divider'></div>
      <nav>
          <ul className='nav-list'>
              <li className='nav-list-item'>Pricing</li>
              <li className='nav-list-item'>About</li>
              <li className='nav-list-item'>Contact</li>
          </ul>
      </nav>
      </header>
    
  )
}

{/* <header></header>     If we want we can divide it more like this component
    style={{ width: "90px"}} Inline Styling
<main></main>
<footer></footer> */}
