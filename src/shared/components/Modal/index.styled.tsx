import styled , { css } from 'styled-components';

export const StyledModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
`;
export const StyledOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
`;

export const StyledModal = styled.div<{ size: string }>`
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  position: relative;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  animation: fadeIn 0.3s ease-in-out;

  ${(props) =>
    props.size === "small" &&
    css`
      width: 300px;
      height: 200px;
    `}

  ${(props) =>
    props.size === "medium" &&
    css`
      width: 500px;
      height: 300px;
    `}

  ${(props) =>
    props.size === "large" &&
    css`
      width: 700px;
      height: 400px;
    `}

  ${(props) =>
    props.size === "extra-large" &&
    css`
      width: 900px;
      height: 500px;
    `}

  .close-button {
    position: absolute;
    top: 10px;
    right: 10px;
    background: transparent;
    border: none;
    font-size: 1.2rem;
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