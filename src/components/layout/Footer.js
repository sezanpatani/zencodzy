import React from 'react';
import styled from '@emotion/styled';

const FooterContainer = styled.footer`
  background: #000;
  color: #fff;
  padding: 3rem 2rem;
  font-family: 'Inter', sans-serif;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const FooterColumn = styled.div`
  h3 {
    font-size: 1.2rem;
    margin-bottom: 1rem;
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  li {
    margin-bottom: 0.5rem;
  }

  a {
    color: #fff;
    text-decoration: none;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 0.8;
    }
  }
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterColumn>
          <h3>DesignCube</h3>
          <p>Digital and Web Design Agency</p>
        </FooterColumn>
        <FooterColumn>
          <h3>Navigation</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/projects">Projects</a></li>
            <li><a href="/get-a-quote">Get a Quote</a></li>
            <li><a href="/join-our-team">Join Our Team</a></li>
          </ul>
        </FooterColumn>
        <FooterColumn>
          <h3>Contact</h3>
          <ul>
            <li>info@designcube.com</li>
            <li>+1 (123) 456-7890</li>
            <li>123 Design Street</li>
            <li>New York, NY 10001</li>
          </ul>
        </FooterColumn>
        <FooterColumn>
          <h3>Social</h3>
          <ul>
            <li><a href="#" target="_blank" rel="noopener noreferrer">Twitter</a></li>
            <li><a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href="#" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href="#" target="_blank" rel="noopener noreferrer">Dribbble</a></li>
          </ul>
        </FooterColumn>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;