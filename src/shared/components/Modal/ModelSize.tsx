import React from "react";
import { StyledModal, StyledOverlay } from "./index.styled";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

 export const FirstModel: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  return isOpen ? (
    <StyledOverlay>
      <StyledModal size="medium">
        <button className="close-button" onClick={onClose}>X</button>
        {children}

      </StyledModal>
    </StyledOverlay>
  ) : null;
};

export const SecondModel: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  return isOpen ? (
    <StyledOverlay>
      <StyledModal size="small">
        <button className="close-button" onClick={onClose}>X</button>
        {children}
      </StyledModal>
    </StyledOverlay>
  ) : null;
};

export const ThirdModel: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  return isOpen ? (
    <StyledOverlay>
      <StyledModal size="large">
        <button className="close-button" onClick={onClose}>X</button>
        {children}
      </StyledModal>
    </StyledOverlay>
  ) : null;
};

export const FourthModel: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  return isOpen ? (
    <StyledOverlay>
      <StyledModal size="extra-large">
        <button className="close-button" onClick={onClose}>X</button>
        {children}
      </StyledModal>
    </StyledOverlay>
  ) : null;
};


