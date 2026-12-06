
import React from "react";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">

            {/* Website Logo */}
            <div className="logo">
                🍔 Foodie<span>Hub</span>
            </div>

            {/* Navigation Links */}
            <ul className="nav-links">
                <li>Home</li>
                <li>Menu</li>
                <li>About</li>
                <li>Contact</li>
            </ul>

            {/* Login Button */}
            <button className="login-btn">
                Login
            </button>

        </nav>
    );
}

export default Navbar;
