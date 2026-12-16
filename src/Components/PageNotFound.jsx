import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/images/logo.png'

const PageNotFound = () => {
    document.title = 'Page Not Found'
  return (
    <>
        <div className="page-not-found">
          <nav>
            <img src={logo} alt="" />
          </nav>
          <div className="main">
            <div className="right">
              <h1>Oops!</h1>
              <h2>Page Not Found</h2>
              <p>The page you're looking for doesn't exist or may have been moved.</p>
                <Link to="/" >Go to Home Page</Link>
            </div>
          </div>
        </div>
    </>
  )
}

export default PageNotFound;