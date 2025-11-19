import React from 'react';
import styled from 'styled-components';

const TestimonialsContainer = styled.section`
  padding: 4rem 2rem;
  text-align: center;
  background-color: #f0f8ff;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 2rem;
  color: #003366;
`;

const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const TestimonialCard = styled.div`
  background-color: #fff;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
`;

const Quote = styled.p`
  font-size: 1.1rem;
  line-height: 1.5;
  color: #333;
  margin-bottom: 1rem;
`;

const Author = styled.p`
  font-size: 1rem;
  font-weight: bold;
  color: #003366;
`;

function Testimonials() {
  return (
    <TestimonialsContainer id="testimonials">
      <Title>Testimonials</Title>
      <TestimonialsGrid>
        <TestimonialCard>
          <Quote>DotCom Infoway transformed our online presence. Their expertise and dedication are unmatched.</Quote>
          <Author>- John Doe, CEO</Author>
        </TestimonialCard>
        <TestimonialCard>
          <Quote>We've seen a significant increase in leads since working with DotCom Infoway. Highly recommended!</Quote>
          <Author>- Jane Smith, Marketing Manager</Author>
        </TestimonialCard>
      </TestimonialsGrid>
    </TestimonialsContainer>
  );
}

export default Testimonials;