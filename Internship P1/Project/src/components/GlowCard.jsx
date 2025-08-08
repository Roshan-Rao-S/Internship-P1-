// import React, { useState } from "react";
// import styled from "styled-components";

// const Wrapper = styled.div`
//   display: flex;
//   gap: 24px;
//   justify-content: center;
//   align-items: center;
//   min-height: 100vh;
// `;

// const Card = styled.div`
//   position: relative;
//   width: 256px;
//   height: 256px;
//   background-color: #1e1e1e;
//   border-radius: 16px;
//   overflow: hidden;
//   transition: transform 0.2s ease;
//   transform: ${(props) => (props.hover ? "scale(1.05)" : "scale(1)")};
//   background-image: ${(props) =>
//     props.hover
//       ? `radial-gradient(circle at ${props.x}px ${props.y}px, rgba(33,150,243,0.4), transparent 60%)`
//       : "none"};
// `;

// const Img = styled.img`
//   width: 100%;
//   height: 100%;
//   object-fit: cover;
//   position: relative;
//   z-index: 5;
// `;

// const Overlay = styled.div`
//   position: absolute;
//   inset: 0;
//   background-color: black;
//   opacity: 0.2;
//   pointer-events: none;
//   border-radius: 16px;
//   z-index: 6;
// `;

// const GlowBox = ({ img }) => {
//   const [pos, setPos] = useState({ x: 0, y: 0 });
//   const [hover, setHover] = useState(false);

//   const handleMouseMove = (e) => {
//     const rect = e.currentTarget.getBoundingClientRect();
//     setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
//   };

//   return (
//     <Card
//       onMouseEnter={() => setHover(true)}
//       onMouseLeave={() => setHover(false)}
//       onMouseMove={handleMouseMove}
//       hover={hover}
//       x={pos.x}
//       y={pos.y}
//     >
//       <Img src={img} alt="Card Visual" />
//       <Overlay />
//     </Card>
//   );
// };

// const GlowCard = () => {
//   const imgs = [
//     "https://preview.cruip.com/open-pro/images/workflow-01.png",
//     "https://preview.cruip.com/open-pro/images/workflow-02.png",
//     "https://preview.cruip.com/open-pro/images/workflow-03.png",
//   ];

//   return (
//     <Wrapper>
//       {imgs.map((src, i) => (
//         <GlowBox key={i} img={src} />
//       ))}
//     </Wrapper>
//   );
// };

// export default GlowCard;

import React, { useState } from "react";
import styled from "styled-components";

const Wrapper = styled.div`
  display: flex;
  gap: 24px;
  justify-content: center;
  align-items: flex-start;
  /* min-height: 100vh; */
`;

const CardWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 256px;
  text-align: center;
  color: #fff;
`;

const Card = styled.div`
  position: relative;
  width: 256px;
  height: 256px;
  background-color: #1e1e1e;
  border-radius: 16px;
  overflow: hidden;
  transition: transform 0.2s ease;
  transform: ${(props) => (props.hover ? "scale(1.05)" : "scale(1)")};
  background-image: ${(props) =>
    props.hover
      ? `radial-gradient(circle at ${props.x}px ${props.y}px, rgba(33,150,243,0.4), transparent 60%)`
      : "none"};
`;

const Img = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: relative;
  z-index: 5;
`;

const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background-color: black;
  opacity: 0.2;
  pointer-events: none;
  border-radius: 16px;
  z-index: 6;
`;

const Title = styled.h3`
  margin-top: 16px;
  margin-bottom: 8px;
  font-size: 18px;
`;

const Desc = styled.p`
  font-size: 14px;
  line-height: 1.5;
  color: #ccc;
`;

const GlowBox = ({ img, title, desc }) => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <CardWrapper>
      <Card
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onMouseMove={handleMouseMove}
        hover={hover}
        x={pos.x}
        y={pos.y}
      >
        <Img src={img} alt={title} />
        <Overlay />
      </Card>
      <Title>{title}</Title>
      <Desc>{desc}</Desc>
    </CardWrapper>
  );
};

const GlowCard = () => {
  const cards = [
    {
      title: "Discover",
      img: "https://preview.cruip.com/open-pro/images/workflow-01.png",
    },
    {
      title: "Design",
      img: "https://preview.cruip.com/open-pro/images/workflow-02.png",
    },
    {
      title: "Develop",
      img: "https://preview.cruip.com/open-pro/images/workflow-03.png",
    },
  ];

  const desc =
    "Streamline the product development flow with a unified platform that aligns on specs and insights.";

  return (
    <Wrapper>
      {cards.map((c, i) => (
        <GlowBox key={i} img={c.img} title={c.title} desc={desc} />
      ))}
    </Wrapper>
  );
};

export default GlowCard;
