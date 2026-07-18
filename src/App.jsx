// import AuthForm from './pages/Auth/AuthForm'
// import Navbar from "./Components/Navbar/Navbar";
// import Sidebar from "./Components/Sidebar/Sidebar";

// function App() {
//   return (
//     <div>
//       <AuthForm />
//       <Navbar/>
//       <Sidebar/>
//     </div>
//   );
// }

// export default App;   

import { useState } from "react";
import AuthForm from "./pages/Auth/AuthForm";
import Navbar from "./Components/Navbar/Navbar";
import Sidebar from "./Components/Sidebar/Sidebar";

import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
  };

  return (
  <>
    {isLoggedIn ? (
      <>
        <Navbar />
        <Sidebar handleLogout={handleLogout} />

        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </>
    ) : (
      <AuthForm setIsLoggedIn={setIsLoggedIn} />
    )}
  </>
);
}

export default App;
