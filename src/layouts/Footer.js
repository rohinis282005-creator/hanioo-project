import React from "react";
import "./Footer.css";
import user from"../images/user.svg"
import play from"../images/play.png"
export default function Footer() {
  return (
    <div>
      <footer className="footer">
    <div className="footer-container">

        
        <div className="footer-left">
            <h2>Hanioo</h2>
            <p>Connecting people through language globally.</p>

            <div className="footer-contact">
                <p><i class="fa-solid fa-phone"></i> +91 729 900 5677</p>
                <p>✉️ salesteam@honeytranslation.com</p>
            </div>
        </div>

        
        <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
                <li>About</li>
                <li>Features</li>
                <li>How it works</li>
                <li>Blog</li>
                <li>Join Wishlist</li>
                <li>Contact</li>
            </ul>
        </div>

        
        <div className="footer-right">
            <h4>Launching Soon on</h4>

            <div class="store-buttons">
                <img src={play} alt=""/>
            </div>
            <br/>
            <img src={user} alt=""/>
            <p className="enrolled">1000+ People are Enrolled</p>
        </div>

    </div>

    <div className="footer-bottom">
        © 2025 Hanioo App. All Rights Reserved.
    </div>
</footer>
    </div>
  );
}
