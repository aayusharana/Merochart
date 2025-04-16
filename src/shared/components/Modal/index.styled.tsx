import styled, { css } from 'styled-components';
interface ModalStyleProps {
  size?: "small" | "medium" | "large" | "extra-large";
}

export const StyledModalHeader = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
`;


export const StyledOverlay = styled.div`
  position: fixed; /* Keeps the overlay fixed */
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: flex-start; /* Align modal from the top, but add padding */
  padding-top: 50px; /* Add some spacing at the top */
  z-index: 1000;
  overflow: auto; /* Allow scrolling if the content overflows */
`;

export const StyledModal = styled.div<ModalStyleProps>`
  background: white;
  border-radius: 8px;
  padding: 20px;
  position: relative;  
  max-width: 90%;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  animation: fadeIn 0.3s ease-in-out;

  ${(props) =>
    props.size === "small" &&
    css`
      width: 300px;
      height: auto;
    `}

  ${(props) =>
    props.size === "medium" &&
    css`
      width: 500px;
      height: auto;
    `}

  ${(props) =>
    props.size === "large" &&
    css`
      width: 750px;
      height: auto;
    `}

  ${(props) =>
    props.size === "extra-large" &&
    css`
      width: 800px;
      height: auto;
    `}

  .close-button {
    position: absolute;
    top: 15px;
    right: 15px;
    background: transparent;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    &:hover {
      color: red;
    }
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
`;
export const StyledModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
`;

