import React from 'react'
import logo from '../assets/images/logo.png'
import { useLocation } from 'react-router-dom'
import AdminNavbar from './Admin/AdminNavbar'
import UsersNavbar from './Users/UsersNavbar'


const Navbar = () => {
    const location = useLocation() // it returns teh location of components - returnd loaction object
    let path = location.pathname
    // console.log(path)
    // console.log(path.startsWith('/usersportal'))
    let bool = path.startsWith('/adminportal')
  return (
    <>
        <div className="navbar">
            <div className="logo">
                <img src={logo} alt="LOGO" />
            </div>
            {bool ? <AdminNavbar /> : <UsersNavbar/>}
        </div>
    </>
  )
}

export default Navbar