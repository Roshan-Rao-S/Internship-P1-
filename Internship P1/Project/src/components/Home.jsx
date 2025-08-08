import React, { useState } from "react";
import styled, { createGlobalStyle } from "styled-components";
import Footer from "./Footer";
import GlowCard from "./GlowCard";
import Pricing from "./Pricing";

const GlobalStyle = createGlobalStyle`
  body, html, #root {
    color: #d1d5db;
    font-family: 'Inter', sans-serif;
  }
`;

const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  overflow-x: hidden;
  position: relative;

  &::before {
    content: "";
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url("http://googleusercontent.com/file_content/4");
    background-size: cover;
    background-position: center;

    z-index: -1;
  }
`;

const Main = styled.main`
  flex-grow: 1;
`;

const Section = styled.section`
  position: relative;
`;

const Container = styled.div`
  max-width: 72rem;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1rem;
  padding-right: 1rem;

  @media (min-width: 640px) {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
`;

const HeroContent = styled.div`
  padding-top: 5rem;
  padding-bottom: 3rem;

  @media (min-width: 768px) {
    padding-top: 10rem;
    padding-bottom: 5rem;
  }
`;

const TextCenter = styled.div`
  text-align: center;
`;

const HeroHeader = styled(TextCenter)`
  padding-bottom: 3rem;

  @media (min-width: 768px) {
    padding-bottom: 4rem;
  }
`;

const H1 = styled.h1`
  font-size: 3rem;
  line-height: 1;
  color: #ffffff;
  font-weight: 800;
  letter-spacing: -0.05em;
  margin-bottom: 1rem;

  @media (min-width: 768px) {
    font-size: 3.75rem;
  }
`;

const H2 = styled.h2`
  font-size: 2.25rem;
  line-height: 2.5rem;
  color: #ffffff;
  font-weight: 700;
  margin-bottom: 1rem;
  @media (min-width: 768px) {
    font-size: 2.5rem;
  }
`;

const H3 = styled.h3`
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 1rem;
`;

const H4 = styled.h4`
  font-size: 1.25rem;
  line-height: 1.75rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  margin-bottom: 0.25rem;
  color: #ffffff;
`;

const Paragraph = styled.p`
  font-size: 1.25rem;
  line-height: 1.75rem;
  color: #9ca3af;
  margin-bottom: 2rem;
`;

const MaxWidthContainer = styled.div`
  max-width: 48rem;
  margin-left: auto;
  margin-right: auto;
`;

const ButtonContainer = styled.div`
  max-width: 20rem;
  margin-left: auto;
  margin-right: auto;

  @media (min-width: 640px) {
    max-width: none;
    display: flex;
    justify-content: center;
  }
`;

const Button = styled.a`
  display: inline-block;
  color: #ffffff;
  background-color: ${(props) => (props.primary ? "#2563eb" : "#374151")};
  width: 100%;
  margin-bottom: 1rem;
  padding: 0.75rem 2rem;
  border-radius: 0.375rem;
  text-align: center;
  cursor: pointer;

  &:hover {
    background-color: ${(props) => (props.primary ? "#1d4ed8" : "#1f2937")};
  }

  @media (min-width: 640px) {
    width: auto;
    margin-bottom: 0;
    margin-left: ${(props) => (props.primary ? "0" : "1rem")};
  }
`;

const VideoThumbnailWrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  margin-bottom: 2rem;
`;

const VideoThumbnailContent = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
`;

const ThumbnailImage = styled.img`
  margin-left: auto;
  margin-right: auto;
  border-radius: 0.5rem;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
`;

const PlayButton = styled.button`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  cursor: pointer;

  svg {
    width: 4rem;
    height: 4rem;
    padding: 0.75rem;
    border-radius: 9999px;
    background-color: rgba(255, 255, 255, 0.25);
    transition: background-color 150ms ease-in-out;
  }

  &:hover svg {
    background-color: rgba(255, 255, 255, 0.3);
  }
`;

const PlayIconPath = styled.path`
  fill: #2563eb;
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.75);
`;

const ModalContent = styled.div`
  position: relative;
  background-color: #000;
  width: 100%;
  max-width: 56rem;
  margin-left: auto;
  margin-right: auto;
`;

const VideoPlayer = styled.video`
  width: 100%;
  height: 100%;
`;

const CloseButton = styled.button`
  position: absolute;
  top: -3rem;
  right: 0;
  margin: 1rem;
  color: #ffffff;
  font-size: 3rem;
  font-weight: 700;
  background: transparent;
  border: none;
  cursor: pointer;
`;

const SectionWithBorder = styled.div`
  padding-top: 3rem;
  padding-bottom: 3rem;
  border-top: 1px solid #1f2937;

  @media (min-width: 768px) {
    padding-top: 5rem;
    padding-bottom: 5rem;
  }
`;

const SectionHeader = styled(TextCenter)`
  max-width: 48rem;
  margin-left: auto;
  margin-right: auto;
  padding-bottom: 3rem;

  @media (min-width: 768px) {
    padding-bottom: 5rem;
  }
`;

const SectionParagraph = styled.p`
  font-size: 1.25rem;
  line-height: 1.75rem;
  color: #9ca3af;
`;

const Grid = styled.div`
  max-width: 24rem;
  margin-left: auto;
  margin-right: auto;
  display: grid;
  gap: 2rem;
  align-items: start;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
    max-width: none;
  }

  @media (min-width: 1024px) {
    gap: 2rem;
  }
`;

const GridItem = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1.5rem;
  background-color: rgba(31, 41, 55, 0.5);
  border-radius: 0.5rem;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
`;

const IconWrapper = styled.div`
  width: 6rem;
  height: 6rem;
  margin-bottom: 1rem;
  background-color: rgba(55, 65, 81, 0.5);
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const IconBox = styled.div`
  width: 4rem;
  height: 4rem;
  background-color: #2563eb;
  border-radius: 0.375rem;
`;

const FeatureParagraph = styled.p`
  color: #9ca3af;
  text-align: center;
`;

const ImageWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 3rem;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
    max-width: 64rem;
    margin: 0 auto;
  }

  @media (min-width: 1024px) {
    gap: 4rem;
  }
`;

const FeatureItem = styled.div`
  text-align: left;
`;

const FeatureTitle = styled(H4)`
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
`;

const FeatureIcon = styled.svg`
  width: 1.5rem;
  height: 1.5rem;
  margin-right: 0.75rem;
  fill: #4f46e5;
`;

const PricingGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const PlanCard = styled.div`
  padding: 2rem;
  border-radius: 0.5rem;
  background-color: rgba(30, 41, 59, 0.5);
  border: 2px solid
    ${(props) => (props.popular ? "#2563eb" : "rgba(51, 65, 85, 0.5)")};
`;

const PlanHeader = styled.div`
  margin-bottom: 1rem;
`;

const PlanPrice = styled.div`
  font-size: 2.25rem;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 0.5rem;

  span {
    font-size: 1rem;
    font-weight: 400;
    color: #9ca3af;
  }
`;

const PlanFeatures = styled.ul`
  list-style: none;
  padding: 0;
  margin-bottom: 2rem;
`;

const FeatureListItem = styled.li`
  display: flex;
  align-items: center;
  margin-bottom: 0.5rem;
  color: #d1d5db;

  svg {
    width: 1rem;
    height: 1rem;
    margin-right: 0.5rem;
    fill: #22c55e;
  }
`;

const PlanButton = styled(Button)`
  width: 100%;
  background-color: ${(props) => (props.popular ? "#2563eb" : "#334155")};

  &:hover {
    background-color: ${(props) => (props.popular ? "#1d4ed8" : "#475569")};
  }
`;

const Testimonial = styled.div`
  margin-top: 4rem;
  padding: 2rem;
  background-color: rgba(30, 41, 59, 0.5);
  border-radius: 0.5rem;
  text-align: center;
`;

const TestimonialText = styled.p`
  font-style: italic;
  color: #d1d5db;
  margin-bottom: 1rem;
`;

const TestimonialAuthor = styled.p`
  font-weight: 700;
  color: #ffffff;
`;

const CtaSection = styled.div`
  margin-top: 4rem;
  text-align: center;
`;

const BlurredBg = styled.img`
  position: absolute;
  //   top: 0;
  left: 0;
  width: 100%;
  //   height: 100%;
  filter: blur(20px);
  transform: scale(1.1);
  z-index: 1;
`;

const ProductImage = styled.img`
  position: relative;
  width: 100%;
  height: auto;
  z-index: 2;
  border-radius: 16px;
`;

const Home = () => {
  const [modalOpen, setModalOpen] = useState(false);

  const heroImage =
    "https://preview.cruip.com/open-pro/images/hero-image-01.jpg";
  const videoSrc = "https://preview.cruip.com/open-pro/videos/video.mp4";
  // const productUiImage = "https://i.imgur.com/G5GYG1y.png";

  const FeaturesList = [
    {
      title: "Project Milestones",
      text: "Track progress across custom flows for your team. Find the right balance for the user, privacy and security.",
      icon: (
        <path d="M3 4.5A1.5 1.5 0 0 1 4.5 3h11A1.5 1.5 0 0 1 17 4.5V11h- период .5a1.5 1.5 0 0 0-1.5 1.5v4.5A1.5 1.5 0 0 1 12.5 19h-8A1.5 1.5 0 0 1 3 17.5v-13zm1.5 0V11h7V4.5h-7z" />
      ),
    },
    {
      title: "Team Views",
      text: "Track progress across custom flows for your team. Find the right balance for the user, privacy and security.",
      icon: (
        <path d="M12.5 3A1.5 1.5 0 0 1 14 4.5v11a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 15.5v-11A1.5 1.5 0 0 1 3.5 3h9zM4 6v2h2V6H4zm4 0v2h2V6H8zm4 0v2h2V6h-2zM4 10v2h2v-2H4zm4 0v2h2v-2H8z" />
      ),
    },
    {
      title: "Advanced Search",
      text: "Track progress across custom flows for your team. Find the right balance for the user, privacy and security.",
      icon: (
        <path d="M15.79,14.38L12.2,10.8a5.5,5.5,0,1,0-1.41,1.41l3.59,3.59a1,1,0,0,0,1.41-1.41ZM10,13.5A3.5,3.5,0,1,1,13.5,10,3.5,3.5,0,0,1,10,13.5Z" />
      ),
    },
    {
      title: "Strategic Initiatives",
      text: "Track progress across custom flows for your team. Find the right balance for the user, privacy and security.",
      icon: (
        <path d="M10,2a1,1,0,0,1,1,1V5.42l5.29-3.17a1,1,0,0,1,1.42,1.42L13.83,9H17a1,1,0,1,1,0,2H13.83l2.88,5.29a1,1,0,0,1-1.42,1.42L11,14.58V17a1,1,0,1,1-2,0V14.58L5.71,17.71a1,1,0,0,1-1.42-1.42L7.17,11H3a1,1,0,1,1,0-2H7.17L4.29,3.71A1,1,0,0,1,5.71,2.29L9,5.42V3A1,1,0,0,1,10,2Z" />
      ),
    },
    {
      title: "Flexible Workflows",
      text: "Track progress across custom flows for your team. Find the right balance for the user, privacy and security.",
      icon: (
        <path d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm-1.5-8.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5zm-2 3a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5zm2-6a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5z" />
      ),
    },
    {
      title: "Unified Timeline",
      text: "Track progress across custom flows for your team. Find the right balance for the user, privacy and security.",
      icon: (
        <path d="M16.707,7.293l-1.414-1.414L10,11.172,8.707,9.879,7.293,11.293,10,14,16.707,7.293Z" />
      ),
    },
  ];

  return (
    <>
      <GlobalStyle />
      <PageWrapper>
        <Main>
          <Section>
            <Container>
              <HeroContent>
                <HeroHeader>
                  <H1>AI-driven tools for product teams</H1>
                  <MaxWidthContainer>
                    <Paragraph>
                      Our landing page template works on all devices, so you
                      only have to set it up once, and get beautiful results
                      forever.
                    </Paragraph>
                    <ButtonContainer>
                      <Button href="#0" primary>
                        Start Building
                      </Button>
                      <Button href="#0">Schedule Demo</Button>
                    </ButtonContainer>
                  </MaxWidthContainer>
                </HeroHeader>

                <VideoThumbnailWrapper>
                  <VideoThumbnailContent>
                    <ThumbnailImage
                      src={heroImage}
                      width="1104"
                      height="576"
                      alt="Video thumbnail"
                    />
                    <PlayButton
                      onClick={() => setModalOpen(true)}
                      aria-label="Watch video"
                    >
                      <svg viewBox="0 0 64 64">
                        <PlayIconPath d="M40 32L24 44V20z"></PlayIconPath>
                      </svg>
                    </PlayButton>
                  </VideoThumbnailContent>
                </VideoThumbnailWrapper>

                {modalOpen && (
                  <ModalOverlay onClick={() => setModalOpen(false)}>
                    <ModalContent onClick={(e) => e.stopPropagation()}>
                      <VideoPlayer
                        src={videoSrc}
                        width="1920"
                        height="1080"
                        loop
                        controls
                        autoPlay
                      ></VideoPlayer>
                      <CloseButton onClick={() => setModalOpen(false)}>
                        &times;
                      </CloseButton>
                    </ModalContent>
                  </ModalOverlay>
                )}
              </HeroContent>
            </Container>
          </Section>

          <Section>
            <Container>
              <SectionWithBorder>
                <SectionHeader>
                  <H2>Map your product journey</H2>
                  <SectionParagraph>
                    Simple and elegant interface to start collaborating with
                    your team in minutes. It seamlessly integrates with your
                    tools and your team's process to make it happen.
                  </SectionParagraph>
                </SectionHeader>

                <GlowCard />
              </SectionWithBorder>
            </Container>
          </Section>

          <Section>
            <Container>
              <HeroContent>
                <SectionHeader>
                  <H2>Built for modern product teams</H2>
                  <SectionParagraph>
                    Open AI reads and understands your files, and with nothing
                    more than a single line of feedback, so you can go further
                    than the speed of thought.
                  </SectionParagraph>
                </SectionHeader>

                <ImageWrapper>
                  <BlurredBg
                    src="https://preview.cruip.com/open-pro/images/features.png"
                    alt="Background Blur"
                  />
                  <ProductImage
                    src="https://preview.cruip.com/open-pro/images/features.png"
                    alt="Product UI"
                  />
                </ImageWrapper>

                <FeaturesGrid>
                  {FeaturesList.map((feature, index) => (
                    <FeatureItem key={index}>
                      <FeatureTitle>
                        <FeatureIcon viewBox="0 0 20 20">
                          {feature.icon}
                        </FeatureIcon>
                        {feature.title}
                      </FeatureTitle>
                      <FeatureParagraph>{feature.text}</FeatureParagraph>
                    </FeatureItem>
                  ))}
                </FeaturesGrid>
              </HeroContent>
            </Container>
          </Section>
          {/* <Pricing /> */}
          <Section>
            <Container>
              <SectionWithBorder>
                <SectionHeader>
                  <H2>Pick the right plan for your business</H2>
                </SectionHeader>
                <PricingGrid>
                  <PlanCard>
                    <PlanHeader>
                      <H3>Freelancer</H3>
                      <PlanPrice>
                        $7 <span>/month</span>
                      </PlanPrice>
                    </PlanHeader>
                    <PlanFeatures>
                      <FeatureListItem>
                        <svg viewBox="0 0 20 20">
                          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
                        </svg>
                        50 users per month
                      </FeatureListItem>
                      <FeatureListItem>
                        <svg viewBox="0 0 20 20">
                          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
                        </svg>
                        Email, Live Chat, WhatsApp
                      </FeatureListItem>
                      <FeatureListItem>
                        <svg viewBox="0 0 20 20">
                          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
                        </svg>
                        Unlimited dashboards
                      </FeatureListItem>
                      <FeatureListItem>
                        <svg viewBox="0 0 20 20">
                          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
                        </svg>
                        Custom integrations
                      </FeatureListItem>
                    </PlanFeatures>
                    <PlanButton>Start free trial</PlanButton>
                  </PlanCard>
                  <PlanCard>
                    <PlanHeader>
                      <H3>Small Team</H3>
                      <PlanPrice>
                        $27 <span>/month</span>
                      </PlanPrice>
                    </PlanHeader>
                    <PlanFeatures>
                      <FeatureListItem>
                        <svg viewBox="0 0 20 20">
                          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
                        </svg>
                        No seat limits
                      </FeatureListItem>
                      <FeatureListItem>
                        <svg viewBox="0 0 20 20">
                          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
                        </svg>
                        Real-time space syncing
                      </FeatureListItem>
                      <FeatureListItem>
                        <svg viewBox="0 0 20 20">
                          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
                        </svg>
                        Automatic data enrichment
                      </FeatureListItem>
                      <FeatureListItem>
                        <svg viewBox="0 0 20 20">
                          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
                        </svg>
                        Custom billing
                      </FeatureListItem>
                    </PlanFeatures>
                    <PlanButton>Start free trial</PlanButton>
                  </PlanCard>
                  <PlanCard popular>
                    <PlanHeader>
                      <H3>Business</H3>
                      <PlanPrice>
                        $47 <span>/month</span>
                      </PlanPrice>
                    </PlanHeader>
                    <PlanFeatures>
                      <FeatureListItem>
                        <svg viewBox="0 0 20 20">
                          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
                        </svg>
                        Adjustable permissions
                      </FeatureListItem>
                      <FeatureListItem>
                        <svg viewBox="0 0 20 20">
                          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
                        </svg>
                        Unlimited reporting
                      </FeatureListItem>
                      <FeatureListItem>
                        <svg viewBox="0 0 20 20">
                          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
                        </svg>
                        Bulk email sending
                      </FeatureListItem>
                      <FeatureListItem>
                        <svg viewBox="0 0 20 20">
                          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
                        </svg>
                        Priority support
                      </FeatureListItem>
                    </PlanFeatures>
                    <PlanButton popular>Start free trial</PlanButton>
                  </PlanCard>
                  <PlanCard>
                    <PlanHeader>
                      <H3>Enterprise Team</H3>
                      <PlanPrice>
                        $87 <span>/month</span>
                      </PlanPrice>
                    </PlanHeader>
                    <PlanFeatures>
                      <FeatureListItem>
                        <svg viewBox="0 0 20 20">
                          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
                        </svg>
                        Strongest connection
                      </FeatureListItem>
                      <FeatureListItem>
                        <svg viewBox="0 0 20 20">
                          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
                        </svg>
                        First calendar interaction
                      </FeatureListItem>
                      <FeatureListItem>
                        <svg viewBox="0 0 20 20">
                          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
                        </svg>
                        Historical attributes
                      </FeatureListItem>
                      <FeatureListItem>
                        <svg viewBox="0 0 20 20">
                          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path>
                        </svg>
                        Time comparisons
                      </FeatureListItem>
                    </PlanFeatures>
                    <PlanButton>Start free trial</PlanButton>
                  </PlanCard>
                </PricingGrid>
                <Testimonial>
                  <TestimonialText>
                    "Open PRO live up to its name. It's incredibly easy to use
                    yet powerful enough to handle all my content needs
                    effortlessly. It's become an essential part of our work
                    routine."
                  </TestimonialText>
                  <TestimonialAuthor>
                    Chris Pick, VP of Product, Disney
                  </TestimonialAuthor>
                </Testimonial>
                <CtaSection>
                  <H2>Join the content-first platform</H2>
                  <ButtonContainer>
                    <Button href="#0" primary>
                      Start Building
                    </Button>
                    <Button href="#0">Schedule Demo</Button>
                  </ButtonContainer>
                </CtaSection>
              </SectionWithBorder>
            </Container>
          </Section>
        </Main>
        <Footer />
      </PageWrapper>
    </>
  );
};

export default Home;
