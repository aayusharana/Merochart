// components/Modal/JayModal.tsx
import React, { useEffect } from 'react';
import {
  Overlay,
  ModalContainer,
  ModalHeader,
  ModalFooter,
} from './index.styled';
import { RxCross2 } from 'react-icons/rx';

interface ButtonProps {
  label: string;
  onClick: () => void;
  type: 'primary' | 'secondary';
}

interface ModalProps {
  open: boolean; 
  cancelFn?: () => void; 
  titleContent?: string; 
  content?: React.ReactNode;
  buttons?: ButtonProps[];
  width?: string; 
  height?: string; 
  position?: 'center' | 'top' | 'bottom';
}

const JayModal: React.FC<ModalProps> = ({
  open,
  cancelFn,
  titleContent,
  content,
  buttons,
  width,
  height,
  position = 'center',
}) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') cancelFn();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [cancelFn]);

  if (!open) return null;
  

  return (
    <Overlay>
      <ModalContainer width={width} height={height} data-position={position}>
        <ModalHeader>
          {titleContent}
          <button onClick={cancelFn} aria-label="Close Modal">
          {<RxCross2/>}
          </button>
        </ModalHeader>
        <div>{content}</div>
        <ModalFooter>
          {buttons.map((btn, index) => (
            <button
              key={index}
              onClick={btn.onClick}
              className={`btn-${btn.type}`}
            >
              {btn.label}
            </button>
          ))}
        </ModalFooter>
      </ModalContainer>
    </Overlay>
  );
};

export default JayModal;
