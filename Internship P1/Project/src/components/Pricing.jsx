import React from "react";
import styled from "styled-components";

// ====== Styled Components ======

const PricingGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
`;
const PlanCard = styled.div`
  padding: 2rem;
  border-radius: 0.5rem;
  background-color: rgba(30, 41, 59, 0.5);
  border: 2px solid
    ${(props) => (props.popular ? "#2563eb" : "rgba(51, 65, 85, 0.5)")};
`;

const PlanHeader = styled.div`
  margin-bottom: 1.5rem;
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
const H3 = styled.h3`
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 1rem;
`;
const PlanFeatures = styled.ul`
  list-style: none;
  padding: 0;
  margin: 1.5rem 0;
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

const PlanButton = styled.button`
  background-color: ${({ popular }) => (popular ? "#0070f3" : "#222")};
  color: white;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  width: 100%;
  transition: background 0.3s ease;

  &:hover {
    background-color: ${({ popular }) => (popular ? "#0059c1" : "#000")};
  }
`;

// ====== Main Component ======

const Pricing = () => {
  return (
    <div>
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
                <path d="..." />
              </svg>
              No seat limits
            </FeatureListItem>
            <FeatureListItem>
              <svg viewBox="0 0 20 20">
                <path d="..." />
              </svg>
              Real-time space syncing
            </FeatureListItem>
            <FeatureListItem>
              <svg viewBox="0 0 20 20">
                <path d="..." />
              </svg>
              Automatic data enrichment
            </FeatureListItem>
            <FeatureListItem>
              <svg viewBox="0 0 20 20">
                <path d="..." />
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
                <path d="..." />
              </svg>
              Adjustable permissions
            </FeatureListItem>
            <FeatureListItem>
              <svg viewBox="0 0 20 20">
                <path d="..." />
              </svg>
              Unlimited reporting
            </FeatureListItem>
            <FeatureListItem>
              <svg viewBox="0 0 20 20">
                <path d="..." />
              </svg>
              Bulk email sending
            </FeatureListItem>
            <FeatureListItem>
              <svg viewBox="0 0 20 20">
                <path d="..." />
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
                <path d="..." />
              </svg>
              Strongest connection
            </FeatureListItem>
            <FeatureListItem>
              <svg viewBox="0 0 20 20">
                <path d="..." />
              </svg>
              First calendar interaction
            </FeatureListItem>
            <FeatureListItem>
              <svg viewBox="0 0 20 20">
                <path d="..." />
              </svg>
              Historical attributes
            </FeatureListItem>
            <FeatureListItem>
              <svg viewBox="0 0 20 20">
                <path d="..." />
              </svg>
              Time comparisons
            </FeatureListItem>
          </PlanFeatures>
          <PlanButton>Start free trial</PlanButton>
        </PlanCard>
      </PricingGrid>
    </div>
  );
};

export default Pricing;
