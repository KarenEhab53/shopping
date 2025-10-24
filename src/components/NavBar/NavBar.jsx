// NavBar.jsx
import { useEffect, useState } from "react";
import "./navbar.css";
import logo from "../../assets/Logo.png";
import { Link } from "react-router-dom";
import { IoCartOutline, IoPersonOutline } from "react-icons/io5";
import { FaTruck } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { useCart } from "../../Context/CartContext";
import Cart from "./Cart/Cart"; // ✅ Import your full cart component

const NavBar = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const data = [
    { icon: <FaTruck />, topic: "Free shipping on orders up 9999 LE" },
    { icon: <FaTruck />, topic: "Free shipping on orders up 9999 LE" },
    { icon: <FaTruck />, topic: "Free shipping on orders up 9999 LE" },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  useEffect(() => {
    const checkLoginStatus = () => {
      const token = localStorage.getItem("token");
      setIsLoggedIn(!!token);
      const user = JSON.parse(localStorage.getItem("User"));
      setUserRole(user?.role || null);
    };
    checkLoginStatus();
    window.addEventListener("storageChange", checkLoginStatus);
    return () => window.removeEventListener("storageChange", checkLoginStatus);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("User");
    setIsLoggedIn(false);
    window.dispatchEvent(new Event("storageChange"));
  };

  return (
    <>
      <div className="navbarLine">
        <div className="navbarLine-container">
          <div className="nav-items-wrapper">
            <div className="nav-items">
              {data.map((item, index) => (
                <div key={index} className="scroll-item">
                  {item.icon} {item.topic}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="NavBar">
          <div className="container">
            {/* Logo */}
            <div className="logos">
              <Link to={"/"} className="logo">
                <img src={logo} alt="Logo" className="logo-img" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button className="menu" onClick={toggleMenu} aria-label="Toggle Menu">
              ☰
            </button>

            {/* Mobile Links */}
            <div className={`links ${isOpen ? "open" : ""}`}>
              <div className="searchContainers">
                <CiSearch className="searchIcons" />
                <input
                  type="text"
                  placeholder="Find your favorite"
                  className="searchInputs"
                />
              </div>
              <Link to="/" onClick={closeMenu}>Home</Link>
              <Link to="/shop" onClick={closeMenu}>Shops</Link>
              <Link to="/collection" onClick={closeMenu}>Collection</Link>
              <Link to="/about" onClick={closeMenu}>About Us</Link>
              <Link to="/contact" onClick={closeMenu}>Contact</Link>

              {userRole === "Admin" && (
                <Link to="/dashboardadmin" onClick={closeMenu} className="admin-link">
                  <FaTruck style={{ marginRight: "6px" }} /> Dashboard Admin
                </Link>
              )}

            {/* Mobile Cart Button */}
<div className="Btn mobile-cart-btn">
  <button onClick={() => {
    setIsCartOpen(true);
    closeMenu(); // Close menu when opening cart
  }}>
    <IoCartOutline /> ({totalItems})

  </button>
</div>


              {isLoggedIn ? (
                <Link to="/login" className="log" onClick={handleLogout}>Logout</Link>
              ) : (
                <Link to="/login" className="log" onClick={closeMenu}>Login</Link>
              )}
            </div>

            {/* Desktop Search */}
            <div className="searchContainer">
              <CiSearch className="searchIcon" />
              <input
                type="text"
                placeholder="Find your next favorite piece ..."
                className="searchInput"
              />
            </div>

            {/* Desktop Buttons */}
            <div className="Btns">
              <button className="btnCreate" onClick={() => setIsCartOpen(true)}>
                <IoCartOutline />
              </button>
              <div className="profile-dropdown">
                <button className="profile-dropdown-toggle" onClick={toggleDropdown}>
                  <IoPersonOutline />
                </button>
                {dropdownOpen && (
                  <div className="profile-dropdown-menu">
                    {isLoggedIn ? (
                      <button onClick={handleLogout} className="logout-button">Logout</button>
                    ) : (
                      <Link to="/login" onClick={toggleDropdown}>Login</Link>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
     
<div>
      {/* ✅ Use your full Cart component here */}
      {isCartOpen && <div className="cart-backdrop" onClick={() => setIsCartOpen(false)} />}
<Cart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity} clearCart={clearCart}/> 

</div>
    </>
  );
};

export default NavBar;
