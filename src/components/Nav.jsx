import React from 'react'
import {NavLink , Link } from 'react-router'
import { useState } from 'react'
function Nav() {
  const [active, setActive] = useState(false);
  const handleClick = () => {
    setActive(!active);
  };
  return (
    <div>
      <>
  {/* ***** Header Area Start ***** */}
  <header className="header-area header-sticky">
    <div className="container">
      <div className="row">
        <div className="col-12">
          <nav className="main-nav">
            {/* ***** Logo Start ***** */}
            <NavLink to="/" className="logo">
              <h1>Villa</h1>
            </NavLink>
            {/* ***** Logo End ***** */}
            {/* ***** Menu Start ***** */}
          <ul className={"nav ${active ? 'active' : ''}"} style={{ display: active ? 'block' : 'none' }}>
              <li>
                <NavLink to="/" >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/products" >
                  proudcts
                </NavLink>
              </li>
              <li>
                <NavLink to="/properties">Properties</NavLink>
              </li>
              <li>
                <NavLink to="/details">Property Details</NavLink>
              </li>
              <li>
                <NavLink to="/contact">Contact Us</NavLink>
              </li>
              <li>
                <a href="#">
                  <i className="fa fa-calendar" /> Schedule a visit
                </a>
              </li>
            </ul>
            <a className="menu-trigger ${active ? 'active' : ''}" onClick={handleClick}>
              <span>Menu</span>
            </a>
            {/* ***** Menu End ***** */}
 
          </nav>
        </div>
      </div>
    </div>
    
  </header>
  {/* ***** Header Area End ***** */}
</>

    </div>
  )
}

export default Nav
