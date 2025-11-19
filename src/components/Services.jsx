import React from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCode, faMobileAlt, faChartLine } from '@fortawesome/free-solid-svg-icons';

const ServicesContainer = styled.section`
  padding: 4rem 2rem;
  text-align: center;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 2rem;
  color: #003366;
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const ServiceCard = styled.div`
  background-color: #fff;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const Icon = styled(FontAwesomeIcon)`
  font-size: 3rem;
  color: #0099CC;
  margin-bottom: 1rem;
`;

const ServiceTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #003366;
`;

const ServiceDescription = styled.p`
  font-size: 1.1rem;
  color: #333;
  line-height: 1.5;
`;

function Services() {
  return (
    <ServicesContainer id="services">
      <Title>Our Services</Title>
      <ServicesGrid>
        <ServiceCard>
          <Icon icon={faCode} />
          <ServiceTitle>Web Development</ServiceTitle>
          <ServiceDescription>We create responsive and user-friendly websites tailored to your business needs.</ServiceDescription>
        </ServiceCard>
        <ServiceCard>
          <Icon icon={faMobileAlt} />
          <ServiceTitle>Mobile App Development</ServiceTitle>
          <ServiceDescription>We develop native and cross-platform mobile apps for iOS and Android.</ServiceDescription>
        </ServiceCard>
        <ServiceCard>
          <Icon icon={faChartLine} />
          <ServiceTitle>Digital Marketing</ServiceTitle>
          <ServiceDescription>We help you reach your target audience and grow your business with effective digital marketing strategies.</ServiceDescription>
        </ServiceCard>
      </ServicesGrid>
    </ServicesContainer>
  );
}

export default Services;