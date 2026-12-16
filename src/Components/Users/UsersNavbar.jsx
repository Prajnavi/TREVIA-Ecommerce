import React from 'react'
import { NavLink } from 'react-router-dom'

const UsersNavbar = () => {
  return (
    <>
    <div className="links">
        <ul>
            <li><NavLink to="/usersportal/" end>Home</NavLink></li>
            <li><NavLink to='/usersportal/about' end>About</NavLink></li>
            <li><NavLink to="/usersportal/products" end>Products</NavLink></li>
            <li><NavLink to="/usersportal/carts" end>Cart</NavLink></li>
            {/* <li><NavLink to="/">Logout</NavLink></li> */}
        </ul>
    </div>
    </>
  )
}

export default UsersNavbar