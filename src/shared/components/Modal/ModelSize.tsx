import React from "react";
import {
  StyledModal,
  StyledModalFooter,
  StyledModalHeader,
  StyledOverlay,
} from "./index.styled";
import { RxCross2 } from "react-icons/rx";
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  size?: "small" | "medium" | "large" | "extra-large";
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  size='medium',
}) => {
  return isOpen ? (
    <StyledOverlay>
      <StyledModal size={size}>
        <button className="close-button" onClick={onClose}>
          {<RxCross2 />}
        </button>
        {children}
      </StyledModal>
      <StyledModalHeader></StyledModalHeader>
      <StyledModalFooter></StyledModalFooter>
    </StyledOverlay>
  ) : null;
};
