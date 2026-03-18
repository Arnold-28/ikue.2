'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [openSubMenu, setOpenSubMenu] = useState(null);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menu when route changes
    useEffect(() => {
        setIsMenuOpen(false);
        setOpenSubMenu(null);
    }, [pathname]);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        if (!!isMenuOpen) {
            setOpenSubMenu(null);
        }
    };

    const handleSubMenuToggle = (e, menuName) => {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            setOpenSubMenu(openSubMenu === menuName ? null : menuName);
        }
    };

    return (
        <>
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
                <div className="nav-inner">
                    <Link href="/" className="nav-logo">
                        <img src="/School images/Logo.webp" alt="IKUE Logo" className="logo-img" />
                        <div className="logo-text">
                            <span className="logo-name">IKUE International</span>
                            <span className="logo-sub">School &amp; PU College, Sindhanur</span>
                        </div>
                    </Link>

                    <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`} id="navLinks">
                        <li><Link href="/">Home</Link></li>

                        <li className={`has-mega ${openSubMenu === 'about' ? 'open' : ''}`}>
                            <Link href="/about" onClick={(e) => handleSubMenuToggle(e, 'about')}>
                                About Us <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform: openSubMenu === 'about' ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}>
                                    <path d="M6 9l6 6 6-6" />
                                </svg>
                            </Link>
                            <div className="mega-menu">
                                <div className="mega-inner">
                                    <div className="mega-card">
                                        <img src="/School images/ikeu1.webp" alt="About IKUE" />
                                        <h4>About IKUE</h4>
                                        <p>Reimagining education with a focus on excellence and holistic development.</p>
                                        <Link href="/about" className="text-link">Read More →</Link>
                                    </div>
                                    <div className="mega-card">
                                        <img src="/School images/ikeu inag2.webp" alt="Our Chairman" />
                                        <h4>Our Chairman</h4>
                                        <p>Dedicated to providing quality education for the next generation of leaders.</p>
                                        <Link href="/management" className="text-link">View Profile →</Link>
                                    </div>
                                    <div className="mega-card">
                                        <img src="/School images/ikeu inag3.webp" alt="Our Principal" />
                                        <h4>Our Principal</h4>
                                        <p>Fostering an environment of innovation, discipline, and academic success.</p>
                                        <Link href="/management" className="text-link">View Profile →</Link>
                                    </div>
                                    <div className="mega-card">
                                        <img src="/School images/ikeu inag5.webp" alt="Campus" />
                                        <h4>Vision & Mission</h4>
                                        <p>Empowering students through values, technology, and global standards.</p>
                                        <Link href="/vision" className="text-link">Our Goal →</Link>
                                    </div>
                                </div>
                            </div>
                        </li>

                        <li className={`has-sub ${openSubMenu === 'admissions' ? 'open' : ''}`}>
                            <Link href="/admissions" onClick={(e) => handleSubMenuToggle(e, 'admissions')}>
                                Admissions <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform: openSubMenu === 'admissions' ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}>
                                    <path d="M6 9l6 6 6-6" />
                                </svg>
                            </Link>
                            <ul className="sub-menu">
                                <li><Link href="/admissions">Admission Process</Link></li>
                                <li><Link href="/life-skills">Life Skills</Link></li>
                                <li><Link href="/achievements">Student Achievements</Link></li>
                            </ul>
                        </li>

                        <li className={`has-mega ${openSubMenu === 'academics' ? 'open' : ''}`}>
                            <Link href="/academics" onClick={(e) => handleSubMenuToggle(e, 'academics')}>
                                Academics <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform: openSubMenu === 'academics' ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}>
                                    <path d="M6 9l6 6 6-6" />
                                </svg>
                            </Link>
                            <div className="mega-menu">
                                <div className="mega-inner">
                                    <div className="mega-card">
                                        <img src="/School images/ikeu ing.webp" alt="ICSE School" />
                                        <h4>ICSE School</h4>
                                        <p>Comprehensive curriculum for foundational excellence in primary and secondary education.</p>
                                        <Link href="/academics" className="text-link">Explore →</Link>
                                    </div>
                                    <div className="mega-card">
                                        <img src="/School images/ikeu s1.webp" alt="PU College" />
                                        <h4>PU College (Science)</h4>
                                        <p>Specialized programs in PCMB, PCMC, and more to prepare for competitive careers.</p>
                                        <Link href="/pu-college" className="text-link">Explore →</Link>
                                    </div>
                                    <div className="mega-card">
                                        <img src="/School images/ikeu2.webp" alt="Faculty" />
                                        <h4>Faculty & Staff</h4>
                                        <p>Experienced educators committed to student growth and academic mentorship.</p>
                                        <Link href="/faculty" className="text-link">View Team →</Link>
                                    </div>
                                    <div className="mega-card">
                                        <img src="/School images/ikeu inag4.JPG" alt="Resources" />
                                        <h4>Academic Resources</h4>
                                        <p>State-of-the-art labs and libraries to support advanced learning.</p>
                                        <Link href="/facilities" className="text-link">View Facilities →</Link>
                                    </div>
                                </div>
                            </div>
                        </li>

                        <li className={`has-sub ${openSubMenu === 'gallery' ? 'open' : ''}`}>
                            <Link href="/gallery" onClick={(e) => handleSubMenuToggle(e, 'gallery')}>
                                Gallery <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform: openSubMenu === 'gallery' ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}>
                                    <path d="M6 9l6 6 6-6" />
                                </svg>
                            </Link>
                            <ul className="sub-menu">
                                <li><Link href="/gallery?type=photos">Photos</Link></li>
                                <li><Link href="/gallery?type=videos">Videos</Link></li>
                            </ul>
                        </li>
                        <li><Link href="/contact">Contact</Link></li>
                    </ul>

                    <div className="nav-cta">
                        <Link href="/admissions" className="btn btn-leaf">Apply Now</Link>
                    </div>

                    <button
                        className={`hamburger ${isMenuOpen ? 'open' : ''}`}
                        id="hamburger"
                        aria-label="Menu"
                        onClick={toggleMenu}
                    >
                        <span></span><span></span><span></span>
                    </button>
                </div>
            </nav>

            <div
                className={`nav-overlay ${isMenuOpen ? 'active' : ''}`}
                id="navOverlay"
                onClick={() => setIsMenuOpen(false)}
            ></div>
        </>
    );
};

export default Navbar;
