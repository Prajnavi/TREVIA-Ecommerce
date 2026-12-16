
import React, { useState } from 'react'
import AdminLogin from './Admin/AdminLogin'
import UserLogin from './Users/UserLogin'
import { Link } from 'react-router-dom'

const LandingPage = () => {
  let [bool, setBool] = useState(true)

  let handleBool = () => {
    setBool(!bool)
  }
  return (
    <>
      <div className='landing-page'>
        <div className="container">
          <div className="welcome-text">
            <h1>Welcome Back!</h1>
            <p>Discover something wonderful, every day.</p>
          </div>
          <div className="btnbox">
            <button
              onClick={handleBool}
              className={bool ? 'left' : 'right'}
            >
              Admin Login
            </button>
            <button
              id='side'
              onClick={handleBool}
              className={bool ? 'togleft' : 'togright'}
            >
              User Login
            </button>
          </div>
          <div className="form-box">
            <h2>{bool ? "Admin Login" : "User Login"}</h2>
            <p className="login-description">
              {bool
                ? "Sign in to access your admin dashboard."
                : "Sign in to explore and shop your favourite products."}
            </p>
            {bool ? <AdminLogin /> : <UserLogin />}
          </div>
          <div className="forgetten">
            <Link to='/forget'>Forgot Password?</Link>
          </div>
          <div className="login-footer">
            <p>Welcome to <strong>TREVIA</strong></p>
          </div>
        </div>
      </div>
    </>
  )
}

export default LandingPage
