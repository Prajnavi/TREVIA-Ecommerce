# TREVIA – E-Commerce Website

**Discover something wonderful, every day.**

TREVIA is a responsive e-commerce web application developed using React.js. It provides an online shopping experience where users can explore different product categories, view product details, and browse available collections. It also includes an admin portal to manage products and users.

The application focuses on a clean user interface, organized product categories, reusable React components, and smooth navigation.

## Features

### Admin Portal
- Admin home page with a shopping-focused dashboard.
- View available products.
- Add new products.
- View detailed product information.
- Manage registered users.
- Add new users.
- Navigate between admin sections.
- Active navigation link highlighting.

### User Portal
- Browse available products.
- Explore different product categories.
- View product details.
- Navigate through product collections.
- Responsive shopping interface.

### Home Page
- Attractive home section.
- Offer banners.
- Product category section.
- Brand introduction section.
- Benefits and shopping experience section.
- Newsletter subscription section.
- Responsive footer.

### UI and Navigation
- Responsive layout for desktop, tablet, and mobile screens.
- React Router for page navigation.
- Active navigation link highlighting using NavLink.
- Reusable React components.
- Consistent styling using nested SCSS.
- Interactive hover effects.

## Technologies Used

| Technology             | Purpose                             |
|------------------------|-------------------------------------|
| React.js               | Frontend development                |
| JavaScript             | Application functionality           |
| HTML5                  | Page structure                      |
| CSS3 / SCSS            | Styling and responsive design       |
| React Router DOM       | Navigation and routing              |
| Axios                  | API communication                   |
| JSON Server            | Mock REST API and data storage      |
| Git & GitHub           | Version control and project hosting |

## Project Structure
```
trevia/
│
├── public/
│   └── favicon.png
│
├── src/
│   ├── assets/
│   │   └── images/
│   │       └── logo.png
│   │
│   ├── Components/
│   │   ├── Admin/
│   │   │   ├── AddProducts.jsx
│   │   │   ├── AddUsers.jsx
│   │   │   ├── AdminLogin.jsx
│   │   │   ├── AdminNavbar.jsx
│   │   │   ├── AdminProtal.jsx
│   │   │   └── Users.jsx
│   │   │
│   │   ├── Users/
│   │   │   ├── UserLogin.jsx
│   │   │   ├── UsersNavbar.jsx
│   │   │   └── UsersPortal.jsx
│   │   │
│   │   ├── LandingPage.jsx
│   │   ├── Navbar.jsx
│   │   └── PageNotFound.jsx
│   │
│   ├── jsondata/
│   │   └── appdata.json
│   │
│   ├── Pages/
│   │   ├── About.jsx
│   │   ├── Carts.jsx
│   │   ├── Footer.jsx
│   │   ├── ForgetPassword.jsx
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   └── ViewMore.jsx
│   │
│   ├── App.css
│   ├── App.jsx
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## Installation and Setup

Follow these steps to run the project locally. 

*Note : Before ensure you have NodeJs in system. To ensure run command  `npm -v` and `node -v` both should display versions.*

### 1. Clone the Repository

```bash
git clone https://github.com/Prajnavi/TREVIA-Ecommerce.git
```

### 2. Navigate to the Project Folder

```bash
cd TREVIA
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start JSON Server

This project uses `appdata.json` as its database, start JSON Server in a separate terminal:

```bash
npx json-server src/jsondata/appdata.json --port 4000
```

The API will be available at:

```text
http://localhost:4000
```

### 5. Start the React Application

Open another terminal and run:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## API Endpoints

The application uses JSON Server for mock API operations.

| Endpoint     | Purpose                                  |
|--------------|------------------------------------------|
| `/products`  | Retrieve and manage products             |
| `/users`     | Retrieve and manage users                |
| `/carts`     | Cart data, if configured in the database |

Base URL:

```text
http://localhost:4000
```

## Design

TREVIA uses a clean and modern shopping interface.

- Primary Color: `#F15A3B`
- Secondary Color: `#D9472B`
- Background: `#FFFFFF`
- Text Color: `#292D32`
- Font Family: Poppins

The design includes responsive layouts, product cards, promotional sections, and consistent navigation.

## Responsive Design

The application is designed to support different screen sizes:

- Desktop computers
- Tablets
- Mobile phones

CSS media queries are used to adjust layouts, navigation, grids, and content spacing.

## Future Enhancements

- Secure authentication and authorization.
- Online payment gateway integration.
- Product search and advanced filtering.
- Product reviews and ratings.
- Order management and order tracking.
- Wishlist functionality.
- Improved shopping cart and checkout experience.
- Deployment with a production database and backend API.

## Author

**Prajnavi**

- GitHub: [github.com/Prajnavi](https://github.com/Prajnavi)
- Portfolio: [prajnavi-portfolio.netlify.app](https://prajnavi-portfolio.netlify.app)


*Note: This project is developed for learning and portfolio purposes.*
