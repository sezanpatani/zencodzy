import React, { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import ProjectCard from '../common/ProjectCard';

const ProjectsContainer = styled.div`
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  font-family: 'Inter', sans-serif;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 2rem;
  text-align: center;
`;

const ProjectGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
`;

const Filter = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 2rem;
  gap: 1rem;
`;

const FilterButton = styled.button`
  padding: 0.5rem 1rem;
  background: ${props => props.active ? '#000' : 'transparent'};
  color: ${props => props.active ? '#fff' : '#000'};
  border: 2px solid #000;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #000;
    color: #fff;
  }
`;

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Here you would typically fetch your projects data
    // For now, we'll use mock data
    const mockProjects = [
      {
        id: 1,
        title: 'Agentic Website',
        description: 'Modern website design for a digital agency',
        image: 'path/to/image',
        category: 'web',
        slug: 'agentic-website'
      },
      // Add more projects here
    ];

    setProjects(mockProjects);
  }, []);

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <ProjectsContainer>
      <Title>Our Projects</Title>
      <Filter>
        <FilterButton 
          active={filter === 'all'} 
          onClick={() => setFilter('all')}
        >
          All
        </FilterButton>
        <FilterButton 
          active={filter === 'web'} 
          onClick={() => setFilter('web')}
        >
          Web Design
        </FilterButton>
        <FilterButton 
          active={filter === 'brand'} 
          onClick={() => setFilter('brand')}
        >
          Branding
        </FilterButton>
      </Filter>
      <ProjectGrid>
        {filteredProjects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ProjectGrid>
    </ProjectsContainer>
  );
};

export default Projects;