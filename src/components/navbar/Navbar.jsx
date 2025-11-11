"use client";

import "./Navbar.scss";
import { useState } from "react";
import Image from "next/image";
import logo from "@/assets/nav-logo.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar padding">
      <div className="boxed">
        <Image
          src={logo}
          alt="logo-img"
          className="navbar__logo"
          width={123}
          height={36}
        />

        <ul
          className={`navbar__links text-m ${
            isMenuOpen ? "navbar__links--open" : ""
          }`}
        >
          <li className="navbar__links__link">Home</li>
          <li className="navbar__links__link">Features</li>
          <li className="navbar__links__link">Solutions</li>
          <li className="navbar__links__link">Pricing</li>
          <li className="navbar__links__link">Resources</li>
        </ul>
        <a href="#" className="navbar__button button-fill">
          Get Started
        </a>

        <div className="navbar__hamburger" onClick={toggleMenu}>
          <span
            className={`navbar__hamburger__line ${
              isMenuOpen ? "navbar__hamburger__line--open" : ""
            }`}
          ></span>
          <span
            className={`navbar__hamburger__line ${
              isMenuOpen ? "navbar__hamburger__line--open" : ""
            }`}
          ></span>
          <span
            className={`navbar__hamburger__line ${
              isMenuOpen ? "navbar__hamburger__line--open" : ""
            }`}
          ></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
