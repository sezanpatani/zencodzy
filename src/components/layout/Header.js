import React from 'react';
import { Link } from 'react-router-dom';
import styled from '@emotion/styled';

const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: #fff;
  font-family: 'Inter', sans-serif;
`;

const Logo = styled(Link)`
  text-decoration: none;
  font-weight: bold;
  font-size: 1.5rem;
  color: #000;
`;

const Nav = styled.nav`
  display: flex;
  gap: 2rem;
`;

const NavLink = styled(Link)`
  text-decoration: none;
  color: #000;
  font-weight: 500;
  transition: color 0.2s ease;

  &:hover {
    color: #666;
  }
`;

const Header = () => {
  return (
    <HeaderContainer>
      <Logo to="/">DesignCube</Logo>
      <Nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/get-a-quote">Get a Quote</NavLink>
        <NavLink to="/join-our-team">Join Our Team</NavLink>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;