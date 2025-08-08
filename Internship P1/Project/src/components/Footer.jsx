import React from "react";
import styled from "styled-components";
import { FaXTwitter, FaGithub } from "react-icons/fa6";
import { SiMedium } from "react-icons/si";

const FooterWrapper = styled.footer`
  background-color: #000;
  color: #fff;
  padding: 2.5rem 1.5rem;
`;

const Grid = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  display: grid;
  gap: 2rem;
  grid-template-columns: repeat(2, 1fr);

  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const Section = styled.div``;

const Title = styled.h4`
  font-weight: 600;
  margin-bottom: 0.5rem;
`;

const List = styled.ul`
  font-size: 0.875rem;
  color: #9ca3af;
  list-style: none;
  padding: 0;
`;

const ListItem = styled.li`
  margin-bottom: 0.25rem;
`;

const BottomBar = styled.div`
  margin-top: 2.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid #1f2937;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 0.875rem;
  color: #9ca3af;

  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: space-between;
  }
`;

const LogoText = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;

  @media (min-width: 768px) {
    margin-bottom: 0;
  }
`;

const IconGroup = styled.div`
  display: flex;
  gap: 1rem;
  font-size: 1.25rem;
  color: #6366f1;
`;

const Footer = () => {
  return (
    <FooterWrapper>
      <Grid>
        <Section>
          <Title>Product</Title>
          <List>
            <ListItem>Features</ListItem>
            <ListItem>Integrations</ListItem>
            <ListItem>Pricing & Plans</ListItem>
            <ListItem>Changelog</ListItem>
            <ListItem>Our method</ListItem>
            <ListItem>User policy</ListItem>
          </List>
        </Section>
        <Section>
          <Title>Company</Title>
          <List>
            <ListItem>About us</ListItem>
            <ListItem>Diversity & Inclusion</ListItem>
            <ListItem>Blog</ListItem>
            <ListItem>Careers</ListItem>
            <ListItem>Financial statements</ListItem>
          </List>
        </Section>
        <Section>
          <Title>Resources</Title>
          <List>
            <ListItem>Community</ListItem>
            <ListItem>Terms of service</ListItem>
            <ListItem>Report a vulnerability</ListItem>
          </List>
        </Section>
        <Section>
          <Title>Content Library</Title>
          <List>
            <ListItem>Templates</ListItem>
            <ListItem>Tutorials</ListItem>
            <ListItem>Knowledge base</ListItem>
            <ListItem>Learn</ListItem>
            <ListItem>Cookie manager</ListItem>
          </List>
        </Section>
      </Grid>

      <BottomBar>
        <LogoText>
          <svg
            width="20"
            height="20"
            viewBox="0 0 32 32"
            fill="#6366f1"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="32" height="32" rx="6" fill="#6366f1" />
            <path d="M22 10H10V22H22V10Z" fill="black" />
          </svg>
          <span>© Cruip.com · Terms</span>
        </LogoText>
        <IconGroup>
          <FaXTwitter />
          <SiMedium />
          <FaGithub />
        </IconGroup>
      </BottomBar>
    </FooterWrapper>
  );
};

export default Footer;
