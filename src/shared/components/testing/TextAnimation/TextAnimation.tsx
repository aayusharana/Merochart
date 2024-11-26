import React from "react";
import styled from "styled-components";

const CoolTextAnimation: React.FC = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-900">
      <TextContainer>
        <span className="text" data-text="Reveal">Reveal</span>
        <span className="text" data-text="Animation">Animation</span>
      </TextContainer>
    </div>
  );
};

export default CoolTextAnimation;

// Styled-components for advanced animations
const TextContainer = styled.div`
  .text {
    font-size: 4rem;
    font-weight: bold;
    position: relative;
    overflow: hidden;
    display: inline-block;
    color: transparent;
    -webkit-text-stroke: 1px rgba(255, 255, 255, 0.8);

    /* Lighting effect */
    text-shadow: 
      0 0 5px rgba(255, 255, 255, 0.5),
      0 0 15px rgba(255, 255, 255, 0.4),
      0 0 30px rgba(255, 255, 255, 0.3),
      0 0 50px rgba(255, 128, 0, 0.2),
      0 0 80px rgba(229, 46, 113, 0.2),
      0 0 100px rgba(255, 128, 0, 0.1);

    &::before {
      content: attr(data-text);
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      color: rgba(255, 255, 255, 0.1);
      z-index: 1;
      filter: blur(5px);
    }

    /* Gradient background animation */
    &::after {
      content: attr(data-text);
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(
        120deg,
        #ff8a00,
        #e52e71,
        #9b59b6,
        #3498db
      );
      background-clip: text;
      -webkit-background-clip: text;
      color: transparent;
      animation: gradientFlow 3s ease-in-out infinite,
        textGlow 2s ease-in-out infinite alternate;
    }
  }

  /* Animations */
  @keyframes gradientFlow {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }

  @keyframes textGlow {
    0% {
      text-shadow: 
        0 0 10px rgba(255, 128, 0, 0.5),
        0 0 20px rgba(229, 46, 113, 0.5),
        0 0 30px rgba(255, 128, 0, 0.4),
        0 0 40px rgba(229, 46, 113, 0.4),
        0 0 50px rgba(255, 128, 0, 0.3);
    }
    100% {
      text-shadow: 
        0 0 20px rgba(255, 255, 255, 0.8),
        0 0 40px rgba(255, 255, 255, 0.7),
        0 0 60px rgba(255, 128, 0, 0.6),
        0 0 80px rgba(229, 46, 113, 0.5),
        0 0 100px rgba(255, 128, 0, 0.4);
    }
  }
`;
