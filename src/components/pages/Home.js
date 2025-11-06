import React from 'react';
import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import Button from '../common/Button';

const HomeContainer = styled.div`
  min-height: 100vh;
  font-family: 'Inter', sans-serif;
`;

const Hero = styled.section`
  height: 90vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  background: #f8f8f8;
  padding: 2rem;
`;

const HeroContent = styled.div`
  max-width: 800px;
`;

const Title = styled(motion.h1)`
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
  font-weight: 700;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled(motion.p)`
  font-size: 1.25rem;
  color: #666;
  margin-bottom: 2rem;
  line-height: 1.6;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
`;

const Home = () => {
  return (
    <HomeContainer>
      <Hero>
        <HeroContent>
          <Title
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Digital Design Agency for Modern Brands
          </Title>
          <Subtitle
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            We create digital experiences that inspire and innovate, helping brands stand out in the digital landscape.
          </Subtitle>
          <ButtonGroup>
            <Button onClick={() => window.location.href = '/get-a-quote'}>
              Get a Quote
            </Button>
            <Button variant="secondary" onClick={() => window.location.href = '/projects'}>
              View Projects
            </Button>
          </ButtonGroup>
        </HeroContent>
      </Hero>
    </HomeContainer>
  );
};

export default Home;