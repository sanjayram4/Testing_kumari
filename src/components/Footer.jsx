import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faLinkedin } from '@fortawesome/free-brands-svg-icons';

const FooterContainer = styled.footer`
  background-color: #003366;
  color: white;
  padding: 2rem;
  text-align: center;
`;

const FooterLinks = styled.div`
  margin-bottom: 1rem;

  a {
    color: white;
    text-decoration: none;
    margin: 0 1rem;
    transition: color 0.3s ease;

    &:hover {
      color: #f0db4f;
    }
  }
`;

const SocialIcons = styled.div`
  font-size: 1.5rem;

  a {
    color: white;
    margin: 0 0.5rem;
    transition: color 0.3s ease;

    &:hover {
      color: #f0db4f;
    }
  }
`;

const Copyright = styled.p`
  font-size: 0.9rem;
`;

function Footer() {
  return (
    <FooterContainer>
      <FooterLinks>
        <Link to="/">Home</Link>
        <Link to="/#about">About Us</Link>
        <Link to="/#services">Services</Link>
        <Link to="/#testimonials">Testimonials</Link>
        <Link to="/contact">Contact</Link>
      </FooterLinks>
      <SocialIcons>
        <a href="#" aria-label="Facebook"><FontAwesomeIcon icon={faFacebook} /></a>
        <a href="#" aria-label="Twitter"><FontAwesomeIcon icon={faTwitter} /></a>
        <a href="#" aria-label="LinkedIn"><FontAwesomeIcon icon={faLinkedin} /></a>
      </SocialIcons>
      <Copyright>&copy; {new Date().getFullYear()} DotCom Infoway. All rights reserved.</Copyright>
    </FooterContainer>
  );
}

export default Footer;