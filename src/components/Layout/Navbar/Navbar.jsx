import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 40);

            // Active link highlighting
            const sections = document.querySelectorAll('section[id]');
            const scrollPos = window.scrollY + 120;

            sections.forEach(section => {
                const top = section.offsetTop;
                const height = section.offsetHeight;
                const id = section.getAttribute('id');

                if (scrollPos >= top && scrollPos < top + height) {
                    setActiveSection(id);
                }
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        document.body.style.overflow = !isMenuOpen ? 'hidden' : '';
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
        document.body.style.overflow = '';
    };

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Expertise', href: '#expertise' },
        { name: 'Stats', href: '#stats' },
        { name: 'Testimonials', href: '#testimonials' },
        { name: 'Clinic', href: '#clinic' },
    ];

    return (
        <nav className={`nav ${isScrolled ? 'nav--scrolled' : ''}`} id="nav">
            <div className="nav__container">
                <a href="#hero" className="nav__brand" onClick={closeMenu}>
                    <span className="nav__brand-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--clr-primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                        </svg>
                    </span>
                    <span className="nav__brand-text">Dr. Mercer</span>
                </a>

                <button
                    className={`nav__toggle ${isMenuOpen ? 'active' : ''}`}
                    id="navToggle"
                    aria-label="Toggle navigation menu"
                    onClick={toggleMenu}
                >
                    <span></span><span></span><span></span>
                </button>

                <ul className={`nav__menu ${isMenuOpen ? 'active' : ''}`} id="navMenu">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a
                                href={link.href}
                                className={`nav__link ${activeSection === link.href.substring(1) ? 'nav__link--active' : ''}`}
                                onClick={closeMenu}
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a href="#booking" className="nav__link nav__link--cta" onClick={closeMenu}>
                            Book Consultation
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
