// import React, { useState } from "react";
// import './Navbar.css'
// import { NavLink, BrowserRouter as Router, Route, Routes } from 'react-router-dom'
// import Home from '../../pages/Home'
// import About from "../../pages/About";
// import Services from "../../pages/Services";
// import Contact from "../../pages/Contact";

// export default function navbar() {
//   const [isMenuOpen, setIsMenuOpen ] = useState(false);
//   const toggleMenu= ()=>{
//     setIsMenuOpen(!isMenuOpen)
//   }
//   return (
//     <Router>
//     <nav className='navbar'>
//       <div className='Navbar-logo'>Student-Dashboard</div>
//       <div className='menu' onClick={toggleMenu}>
//         <div className='menu-icon'></div>
//         <div className='menu-icon'></div>
//         <div className='menu-icon'></div>
//       </div>

//       <ul className={isMenuOpen ? 'navbar-links active' : 'navbar-links'}>
//       import React, { useState } from "react";
// import "./Navbar.css";
// import { NavLink } from "react-router-dom";

// export default function Navbar() {

//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen);
//   };

//   return (
//     <nav className="navbar">

//       <div className="Navbar-logo">
//         Student Dashboard
//       </div>

//       <div className="menu" onClick={toggleMenu}>
//         <div className="menu-icon"></div>
//         <div className="menu-icon"></div>
//         <div className="menu-icon"></div>
//       </div>

//       <ul className={isMenuOpen ? "navbar-links active" : "navbar-links"}>

//         <li>
//           <NavLink to="/">Home</NavLink>
//         </li>

//         <li>
//           <NavLink to="/about">About</NavLink>
//         </li>

//         <li>
//           <NavLink to="/services">Services</NavLink>
//         </li>

//         <li>
//           <NavLink to="/contact">Contact</NavLink>
//         </li>

//       </ul>

//     </nav>
//   );
// }
//       </ul>
//     </nav>

//     <Routes>
//       <Route path='/' element={<Home/>}></Route>
//       <Route path='About' element={<About/>}></Route>
//       <Route path='Services' element={<Services/>}></Route>
//       <Route path='Contact' element={<Contact/>}></Route>
//     </Routes>
    
//     </Router>
//   )
// }


import React, { useState } from "react";
import "./Navbar.css";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="Navbar-logo">
        Student Dashboard
      </div>

      <div className="menu" onClick={toggleMenu}>
        <div className="menu-icon"></div>
        <div className="menu-icon"></div>
        <div className="menu-icon"></div>
      </div>

      <ul className={isMenuOpen ? "navbar-links active" : "navbar-links"}>
        <li>
          <NavLink to="/">Home</NavLink>
        </li>

        <li>
          <NavLink to="/about">About</NavLink>
        </li>

        <li>
          <NavLink to="/services">Services</NavLink>
        </li>

        <li>
          <NavLink to="/contact">Contact</NavLink>
        </li>
      </ul>
    </nav>
  );
}