import React from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/Logo.png";
import profilePic from "../assets/profile-pic.png";
import "../App.css";

// Nav icons
import HomeIcon from "../assets/home-icon.png";
import SkillsIcon from "../assets/skills-icon.png";
import ExperienceIcon from "../assets/experience-icon.png";
import ContactIcon from "../assets/contacts-icon.png";

function PortfolioHeader() {
  return (
    <div className='portfolio-header'>
      <header className='App-header'>
        <img src={logo} className='App-logo' alt='logo' />
      </header>

      {/* Glass Nav Bar */}
      <nav className='glass-nav'>
        <ul className='nav-links'>
          <NavLink to='/' end className='nav-text'>
            <li>
              <img src={HomeIcon} alt='home-icon' className='nav-icon' />
              Home
            </li>
          </NavLink>
          <NavLink to='/ui-ux' className='nav-text'>
            <li>
              <img src={SkillsIcon} alt='skills-icon' className='nav-icon' />
              Skills
            </li>
          </NavLink>

          <NavLink to='/experience' className='nav-text'>
            <li>
              <img
                src={ExperienceIcon}
                alt='experience-icon'
                className='nav-icon'
              />
              <a href='#experience' className='nav-text'>
                Experience
              </a>
            </li>
          </NavLink>

          <NavLink to='/contact' className='nav-text'>
            <li>
              <img src={ContactIcon} alt='contact-icon' className='nav-icon' />
              <a href='#contact' className='nav-text'>
                Contact
              </a>
            </li>
          </NavLink>
        </ul>
      </nav>

      <img src={profilePic} className='profilePic' alt='profile' />
    </div>
  );
}

export default PortfolioHeader;
