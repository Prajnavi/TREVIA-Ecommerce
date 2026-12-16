import React from "react";
import { Link, useLocation } from "react-router-dom";
import Footer from './Footer';
import TravelExploreIcon from '@mui/icons-material/TravelExplore';
import LocalMallIcon from '@mui/icons-material/LocalMall';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';

const categories = [
  {
    name: "Men's Fashion",
    image:
      "https://i.pinimg.com/736x/d5/74/15/d574155dee358bc50c2307c891d292e7.jpg",
    path: "/categories/men-clothing",
  },
  {
    name: "Jewellery",
    image:
      "https://i.pinimg.com/736x/26/3a/97/263a97e01662e422159905bf7cffef66.jpg",
    path: "/categories/jewellery",
  },
  {
    name: "Women's Fashion",
    image:
      "https://i.pinimg.com/474x/1c/aa/75/1caa757a04de4ae1d0f9169f2106bceb.jpg?nii=t",
    path: "/categories/women-clothing",
  },
  
  {
    name: "Electronics",
    image:
      "https://img.freepik.com/premium-photo/collection-electronic-devices-including-laptop-phone-ipod_1065421-12202.jpg?w=2000",
    path: "/categories/electronics",
  },
];

const Home = () => {
  let location = useLocation()
  let bool = location.pathname.startsWith(`/adminportal`)
  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-label">WELCOME TO TREVIA</span>

          <h1>
            Make Your Everyday
            <span> Shopping Wonderful.</span>
          </h1>

          <p>
            Discover a world of fashion, jewellery and electronics.
            Find the things you love and bring something wonderful
            into your everyday life.
          </p>

          { bool ? 
          <Link to="/adminportal/products" className="shop-btn">
            Explore Collection
          </Link> :
          <Link to="/usersportal/products" className="shop-btn">
            Explore Collection
          </Link>
          }

          

          <div className="hero-note">
            <span className="note-line"></span>
            <span>Discover. Shop. Enjoy.</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://img.freepik.com/premium-photo/essentials-fashion-apparel-footwear-accessories_818261-13345.jpg?w=2000"
            alt="TREVIA shopping collection"
          />

          <div className="image-tag">
            <span>YOUR STYLE, YOUR CHOICE</span>
            <h3>Find Your Something Special</h3>
          </div>
        </div>
      </section>

      <section className="offer-section">

        <div className="offer-card fashion-offer">
          <div className="offer-content">
            <span>NEW ARRIVALS</span>
            <h2>Style That Speaks.</h2>
            <p>Discover your next favourite look.</p>
            { bool ? 
            <Link to="/adminportal/products">
              Shop Fashion
            </Link> :
            <Link to="/usersportal/products">
              Shop Fashion
            </Link>
            }
          </div>
        </div>

        <div className="offer-card jewellery-offer">
          <div className="offer-content">
            <span>TIMELESS COLLECTION</span>
            <h2>Elegance in Every Detail.</h2>
            <p>Find something special for every occasion.</p>
            { bool ? 
            <Link to="/adminportal/products">
              Explore Fashion
            </Link> :
            <Link to="/usersportal/products">
              Explore Fashion
            </Link>
            }
          </div>
        </div>

      </section>

      <section className="brand-intro">
        <span>A LITTLE MORE STYLE, A LITTLE MORE YOU</span>
        <h2>Make Every Choice a Statement.</h2>
        <p>
          From everyday essentials to special finds, explore collections
          that bring together comfort, quality and style. At TREVIA,
          there's something wonderful waiting for everyone.
        </p>
      </section>

      <section className="category-section">
        <div className="section-heading">
          <div>
            <span>OUR COLLECTION</span>
            <h2>Explore Our Categories</h2>
            <p>Find everything you love, all in one place.</p>
          </div>
            { bool ? 
              <Link to="/adminportal/products">
                View All Products
              </Link> :
              <Link to="/usersportal/products" className="view-all">
                 View All Products
              </Link>
            }
        </div>

        <div className="category-grid">
          {categories.map((category, index) => (
            <Link
              to={category.path}
              className="category-card"
              key={index}
            >
              <div className="category-image">
                <img src={category.image} alt={category.name} />
                {/* <span className="category-arrow">-</span> */}
              </div>
              <h3>{category.name}</h3>
              <span className="category-link">Explore Collection</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="benefits-section">
        <div className="benefits-heading">
          <span>THE TREVIA EXPERIENCE</span>
          <h2>A Better Way to Shop.</h2>
        </div>

        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">
              <TravelExploreIcon />
            </div>
            <h3>Curated Collections</h3>
            <p>
              Explore thoughtfully selected products for your everyday needs.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">
              <LocalOfferIcon/>
            </div>
            <h3>Made for Everyone</h3>
            <p>
              Discover something for every style, preference and occasion.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">
              <LocalMallIcon/>
            </div>
            <h3>Easy Shopping</h3>
            <p>
              Enjoy a simple and convenient shopping experience from start to finish.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <div className="newsletter-content">
          <span>STAY IN THE LOOP</span>
          <h2>Something Wonderful Is Coming Your Way.</h2>
          <p>
            Subscribe to discover new arrivals, special offers and
            updates from TREVIA.
          </p>
        </div>

        <form
          className="newsletter-form"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you for subscribing to TREVIA!");
            e.target.reset();
          }}
        >
          <input
            type="email"
            placeholder="Enter your email address"
            required
          />
          <button type="submit">Subscribe</button>
        </form>
      </section>

      {/* Footer */}
     <Footer />

    </div>
  );
};

export default Home;
