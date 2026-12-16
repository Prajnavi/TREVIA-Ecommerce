import React from 'react'
import { Link } from 'react-router-dom'
import Footer from './Footer'
import DiamondIcon from '@mui/icons-material/Diamond';
import CableIcon from '@mui/icons-material/Cable';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';


const About = () => {
  return (
    <>
    <div className="about-page">

      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="head-orange">GET TO KNOW US</span>
          <h1>
            More Than Shopping,
            <span> It's an Experience.</span>
          </h1>
          <p>
            Welcome to TREVIA, a place where style meets simplicity.
            Discover fashion, jewellery and electronics that bring
            something wonderful to your everyday life.
          </p>
          <Link to="/usersportal/products" className="about-btn">
            Explore Our Collection
          </Link>
        </div>

        <div className="about-hero-image">
          <img
            src="https://i.pinimg.com/736x/ce/b7/aa/ceb7aa16f759704a103106ad1ff4b149.jpg"
            alt="TREVIA shopping experience"
          />
        </div>
      </section>

      {/* OUR STORY */}
      <section className="our-story">
        <div className="story-image">
          <img
            src="https://i.pinimg.com/1200x/dc/84/f8/dc84f8644e503f47710e45a783419603.jpg"
            alt="Fashion shopping collection"
          />
        </div>

        <div className="story-content">
          <span className="head-orange">OUR STORY</span>
          <h2>A Little More Style, A Little More You.</h2>
          <p>
            TREVIA was created with a simple idea: shopping should be
            enjoyable, convenient and inspiring.
          </p>
          <p>
            From fashionable clothing and beautiful jewellery to
            everyday electronics, we bring different collections
            together in one place so you can explore what you love.
          </p>
          <p>
            We believe that the little things you choose can make
            everyday moments more special.
          </p>
          <Link to="/usersportal/products" className="text-link">
            Discover TREVIA 
          </Link>
        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="what-we-offer">
        <div className="section-heading">
          <span className="head-orange">EXPLORE TREVIA</span>
          <h2>Everything You Love, In One Place.</h2>
          <p>
            Explore different collections designed to complement
            your everyday lifestyle.
          </p>
        </div>

        <div className="offer-grid">
          <div className="offer-item">
            <div className="offer-icon">
              <ShoppingBagIcon />
            </div>
            <h3>Fashion</h3>
            <p>
              Explore clothing collections that reflect your
              personality and style.
            </p>
          </div>

          <div className="offer-item">
            <div className="offer-icon">
              <DiamondIcon />
            </div>
            <h3>Jewellery</h3>
            <p>
              Discover elegant accessories for everyday wear
              and special occasions.
            </p>
          </div>

          <div className="offer-item">
            <div className="offer-icon">
              <CableIcon />
            </div>
            <h3>Electronics</h3>
            <p>
              Find useful gadgets and electronics for your
              everyday needs.
            </p>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="our-values">
        <div className="values-content">
          <span className="head-orange">WHAT MAKES US DIFFERENT</span>
          <h2>Shopping That Feels Simple and Special.</h2>
          <p>
            At TREVIA, we want every visit to be an enjoyable
            experience. We focus on bringing variety, convenience
            and a simple way to discover products you love.
          </p>
        </div>

        <div className="values-list">
          <div className="value-item">
            <span>01</span>
            <div>
              <h3>Variety in Every Collection</h3>
              <p>Explore different products and categories in one place.</p>
            </div>
          </div>

          <div className="value-item">
            <span>02</span>
            <div>
              <h3>Simple Shopping Experience</h3>
              <p>Browse collections and discover products with ease.</p>
            </div>
          </div>

          <div className="value-item">
            <span>03</span>
            <div>
              <h3>Something for Everyone</h3>
              <p>Find products that match different needs and preferences.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="about-cta">
        <span className="head-orange">YOUR NEXT FAVOURITE FIND AWAITS</span>
        <h2>Discover Something Wonderful, Every Day.</h2>
        <p>
          Explore our collections and find something that makes
          your everyday a little more special.
        </p>
        <Link to="/usersportal/products" className="about-btn">
          Start Shopping 
        </Link>
      </section>

    </div>
    <Footer />
    </>
  )
}

export default About
