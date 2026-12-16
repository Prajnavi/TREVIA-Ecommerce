import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      {/* Footer */}
      <footer className="store-footer">
        <div className="footer-brand">
          <h2>
            TREVIA<span>.</span>
          </h2>
          <p>Discover something wonderful, every day.</p>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/usersportal/">Home</Link>
          <Link to="/usersportal/products">All Products</Link>
          {/* <Link to="/categories">Categories</Link> */}
        </div>

        <div className="footer-links">
          <h3>Customer Care</h3>
          <Link to="/forget">Contact Us</Link>
          <Link to="/usersportal/about">About Us</Link>
          <Link to="/forget">Help Centre</Link>
        </div>

        <div className="footer-links">
          <h3>Follow Us</h3>
          <a href="https://www.instagram.com/">Instagram</a>
          <a href="https://www.facebook.com/">Facebook</a>
          <a href="https://www.pinterest.com/">Pinterest</a>
        </div>

        <div className="copyright">
          <p>&copy; 2026 TREVIA. All Rights Reserved.</p>
          <p>Made for the love of shopping.</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
