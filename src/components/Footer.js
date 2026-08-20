
import React from 'react';
import '../styles/Footer.css';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#about">About</a></li>
                            <li><a href="#skills">Skills</a></li>
                            <li><a href="#projects">Projects</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h3>Resources</h3>
                        <ul>
                            {/* PLACEHOLDER: Add relevant resources or links */}
                            <li><a href="#blog">Blog</a></li>
                            <li><a href="#resume">Resume</a></li>
                            <li><a href="#portfolio">Portfolio</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h3>Follow Me</h3>
                        <div className="footer-socials">
                            {/* PLACEHOLDER: Replace href with your actual social media profiles */}
                            <a href="https://github.com/Keerthi-Badri" target="_blank" rel="noopener noreferrer">
                                <FaGithub />
                            </a>
                            <a href="https://www.linkedin.com/in/keerthi-badri-20b921304/" target="_blank" rel="noopener noreferrer">
                                <FaLinkedin />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    {/* PLACEHOLDER: Replace 'Your Name' with your actual name */}
                    <p>&copy; {currentYear} Keerthi Badri. All rights reserved.</p>
                    <p>Designed & Developed with ❤️</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
