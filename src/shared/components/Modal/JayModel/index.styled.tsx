// components/Modal/index.styled.tsx
import styled from 'styled-components';

export const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

export const ModalContainer = styled.div<{ width?: string; height?: string }>`
  background: white;
  border-radius: 16px;
  width: ${(props) => props.width || '600px'};
  height: ${(props) => props.height || 'auto'};
  padding: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  position: relative;
`;

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  font-size: 1.25rem;
  font-weight: bold;
`;

export const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;

  button {
    padding: 8px 16px;
    border-radius: 8px;
    border: none;
    cursor: pointer;

    &.btn-primary {
      background-color: #007bff;
      color: white;
      &:hover {
        background-color: #0056b3;
      }
    }

    &.btn-secondary {
      background-color: #f0f0f0;
      color: #333;
      &:hover {
        background-color: #d6d6d6;
      }
    }
  }
`;
