import React from 'react';
import styled from 'styled-components';

const ContactContainer = styled.section`
  padding: 4rem 2rem;
  text-align: center;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 2rem;
  color: #003366;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  max-width: 500px;
  margin: 0 auto;
`;

const Label = styled.label`
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
  text-align: left;
  color: #333;
`;

const Input = styled.input`
  padding: 0.8rem;
  margin-bottom: 1.5rem;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 1rem;
`;

const Textarea = styled.textarea`
  padding: 0.8rem;
  margin-bottom: 1.5rem;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 1rem;
  min-height: 150px;
`;

const Button = styled.button`
  background-color: #003366;
  color: white;
  padding: 1rem 2rem;
  border: none;
  border-radius: 5px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #005588;
  }
`;

function Contact() {
  return (
    <ContactContainer>
      <Title>Contact Us</Title>
      <Form>
        <Label htmlFor="name">Name</Label>
        <Input type="text" id="name" name="name" placeholder="Your Name" />

        <Label htmlFor="email">Email</Label>
        <Input type="email" id="email" name="email" placeholder="Your Email" />

        <Label htmlFor="message">Message</Label>
        <Textarea id="message" name="message" placeholder="Your Message"></Textarea>

        <Button type="submit">Send Message</Button>
      </Form>
    </ContactContainer>
  );
}

export default Contact;