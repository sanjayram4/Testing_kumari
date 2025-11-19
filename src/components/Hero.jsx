import React from 'react';
import styled from 'styled-components';

const HeroContainer = styled.section`
  background: linear-gradient(to right, #003366, #0099CC);
  color: white;
  text-align: center;
  padding: 5rem 2rem;
`;

const Title = styled.h1`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  font-size: 1.5rem;
  margin-bottom: 2rem;
`;

const Button = styled.a`
  background-color: #f0db4f;
  color: #003366;
  padding: 1rem 2rem;
  text-decoration: none;
  border-radius: 5px;
  font-weight: bold;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #c6ad2e;
  }
`;

function Hero() {
  return (
    <HeroContainer>
      <Title>Welcome to DotCom Infoway</Title>
      <Subtitle>Your Partner in Digital Transformation</Subtitle>
      <Button href="/contact">Get Started</Button>
    </HeroContainer>
  );
}

export default Hero;