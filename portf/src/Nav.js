import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import ScrollToHashElement from './ScrollToHashElement.tsx';
import './Nav.css';

function Nav({ title }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <nav className="nav-container" aria-label="Main">
        <div className="nav-links">
          <NavLink to="/resume">Resume</NavLink>
          <NavLink to="/work">Work Experience</NavLink>
        </div>
        <NavLink className="nav-title" to="/">{title}</NavLink>
        <div className="nav-links">
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/projects">Projects</NavLink>
        </div>
      </nav>
      <ScrollToHashElement />
      <Outlet />
    </>
  );
}

export default Nav;
