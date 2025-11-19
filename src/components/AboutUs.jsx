import React from 'react';
import styled from 'styled-components';

const AboutUsContainer = styled.section`
  padding: 4rem 2rem;
  text-align: center;
  background-color: #f9f9f9;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
  color: #003366;
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: space-around;
    text-align: left;
  }
`;

const Image = styled.img`
  width: 80%;
  max-width: 400px;
  border-radius: 10px;
  margin-bottom: 2rem;

  @media (min-width: 768px) {
    margin-bottom: 0;
  }
`;

const Text = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  color: #333;
  max-width: 600px;
`;

function AboutUs() {
  return (
    <AboutUsContainer id="about">
      <Title>About Us</Title>
      <Content>
        <Image src="https://images.unsplash.com/photo-1505628356033-6da88e140f0a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29tcGFueXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60" alt="Company Team" />
        <Text>
          DotCom Infoway is a leading IT solutions provider, dedicated to helping businesses thrive in the digital age. With a focus on innovation and client satisfaction, we offer a wide range of services including web development, mobile app development, digital marketing, and IT consulting. Our experienced team is committed to delivering high-quality solutions that meet your unique business needs.
        </Text>
      </Content>
    </AboutUsContainer>
  );
}

export default AboutUs;