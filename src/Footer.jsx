
import React from "react";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-container">

                {/* About Section */}
                <div className="footer-about">
                    <h2>🍔 Foodie<span>Hub</span></h2>

                    <p>
                        Delicious food, fresh ingredients
                        and happy moments delivered
                        straight to your doorstep.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="footer-links">
                    <h3>Quick Links</h3>

                    <ul>
                        <li>Home</li>
                        <li>Menu</li>
                        <li>About Us</li>
                        <li>Contact</li>
                    </ul>
                </div>

                {/* Contact Section */}
                <div className="footer-contact">
                    <h3>Contact Us</h3>

                    <p>📍 Hyderabad, India</p>
                    <p>📧 support@foodiehub.com</p>
                    <p>📞 +91 98765 43210</p>
                </div>

                {/* Social Media */}
                <div className="footer-social">
                    <h3>Follow Us</h3>

                    <p>Instagram</p>
                    <p>Facebook</p>
                    <p>Twitter</p>
                </div>

            </div>

            <div className="footer-bottom">
                <p>
                    © 2026 FoodieHub. All Rights Reserved.
                </p>
            </div>

        </footer>
    );
}

export default Footer;
