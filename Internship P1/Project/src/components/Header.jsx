import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";

function Header() {
  return (
    <Container>
      <NavBar>
        <Link to="/home">
          <Logo
            src="https://preview.cruip.com/open-pro/images/logo.svg"
            alt="Logo"
          />
        </Link>

        <NavLinks>
          <NavLnk to="/home"></NavLnk>
          <NavLnk to="/pricing">Pricing</NavLnk>
          <NavLnk to="/about">About Us</NavLnk>
          <NavLnk to="/blog">Blog</NavLnk>
          <NavLnk to="/help-center">Help Centre</NavLnk>
          <NavLnk to="/resources">Resources</NavLnk>
        </NavLinks>
        <Actions>
          <SignIn to="/signin">Sign In</SignIn>
          <Register to="/register">Register</Register>
        </Actions>
      </NavBar>
    </Container>
  );
}

export default Header;

// Styled components
const Container = styled.div`
  display: flex;
  justify-content: center;
  padding: 16px 20px;
`;

const NavBar = styled.nav`
  background: #161622;
  border-radius: 12px;
  padding: 12px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 1200px;
`;

const Logo = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 6px;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 24px;
`;

const NavLnk = styled(Link)`
  color: #d0d3f5;
  text-decoration: none;
  font-size: 15px;
  &:hover {
    text-decoration: underline;
  }
`;

const Actions = styled.div`
  display: flex;
  gap: 10px;
`;

const SignIn = styled(Link)`
  padding: 6px 12px;
  border-radius: 6px;
  background: #1c1c2b;
  color: #c9ccf0;
  text-decoration: none;
`;

const Register = styled(Link)`
  padding: 6px 12px;
  border-radius: 6px;
  background: #6c63ff;
  color: white;
  font-weight: 500;
  text-decoration: none;
`;
