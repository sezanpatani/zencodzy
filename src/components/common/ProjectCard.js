import React from 'react';
import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CardContainer = styled(motion.div)`
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease;
  cursor: pointer;
`;

const ImageContainer = styled.div`
  width: 100%;
  height: 240px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }
`;

const Content = styled.div`
  padding: 1.5rem;
`;

const Title = styled.h3`
  margin: 0 0 0.5rem;
  font-size: 1.25rem;
  font-weight: 600;
`;

const Description = styled.p`
  margin: 0;
  color: #666;
  font-size: 0.875rem;
  line-height: 1.5;
`;

const ProjectCard = ({ project }) => {
  return (
    <CardContainer
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Link to={`/projects/${project.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <ImageContainer>
          <img src={project.image} alt={project.title} />
        </ImageContainer>
        <Content>
          <Title>{project.title}</Title>
          <Description>{project.description}</Description>
        </Content>
      </Link>
    </CardContainer>
  );
};

export default ProjectCard;