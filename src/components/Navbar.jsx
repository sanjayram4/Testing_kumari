import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars } from '@fortawesome/free-solid-svg-icons'; // Import the menu icon

const Nav = styled.nav`
  background-color: #003366;
  color: white;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  text-decoration: none;

  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2rem;

  @media (max-width: 768px) {
    display: none; /* Hide on smaller screens */
  }
`;

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: #f0db4f;
  }
`;

const MenuIcon = styled.button`
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  display: none; /* Hidden by default */

  @media (max-width: 768px) {
    display: block; /* Show on smaller screens */
  }
`;

function Navbar() {
  return (
    <Nav>
      <Logo to="/">DotCom Infoway</Logo>
      <NavLinks>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/#about">About Us</NavLink>
        <NavLink to="/#services">Services</NavLink>
        <NavLink to="/#testimonials">Testimonials</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </NavLinks>
      <MenuIcon>
        <FontAwesomeIcon icon={faBars} />
      </MenuIcon>
    </Nav>
  );
}

export default Navbar;