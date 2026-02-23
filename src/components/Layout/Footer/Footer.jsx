import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer__container">
                <div className="footer__top">
                    <div className="footer__brand">
                        <a href="#hero" className="footer__logo">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--clr-white)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                            </svg>
                            <span>Dr. Alexander Mercer</span>
                        </a>
                        <p className="footer__tagline">Board-Certified Senior Surgeon · Coimbatore</p>
                    </div>
                    <div className="footer__links">
                        <div className="footer__col">
                            <h4>Quick Links</h4>
                            <a href="#about">About</a>
                            <a href="#expertise">Expertise</a>
                            <a href="#stats">Stats</a>
                            <a href="#testimonials">Testimonials</a>
                        </div>
                        <div className="footer__col">
                            <h4>Specializations</h4>
                            <a href="#expertise">Cardiothoracic</a>
                            <a href="#expertise">Minimally Invasive</a>
                            <a href="#expertise">Reconstructive</a>
                            <a href="#expertise">Surgical Oncology</a>
                        </div>
                        <div className="footer__col">
                            <h4>Contact Info</h4>
                            <a href="tel:+919876543210">+91 98765 43210</a>
                            <a href="mailto:consult@surgeoncoimbatore.com">consult@surgeoncoimbatore.com</a>
                            <a href="#clinic">Avinashi Road, Coimbatore</a>
                        </div>
                    </div>
                </div>
                <div className="footer__bottom">
                    <p>&copy; 2026 Dr. Alexander Mercer. All rights reserved.</p>
                    <div className="footer__legal">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                        <a href="#">HIPAA Notice</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
