import React, { useEffect } from 'react';
import './ModelView.css'; 

interface ButtonProps {
  label: string;
  onClick: () => void;
  type?: 'primary' | 'secondary' | 'danger';
}

interface ModalTypeProps {
  open: boolean;
  cancelFn: () => void;
  primaryFn?: () => void;
  secondaryFn?: () => void;
  closeIcon?: string | React.ReactNode;
  content?: React.ReactNode;
  titleContent?: React.ReactNode;
  className?: string;
  position?: 'top-right' | 'top-left' | 'center-top' | 'center';
  buttons?: ButtonProps[];
}

export const ModalView: React.FC<ModalTypeProps> = ({
  open,
  cancelFn,
//   primaryFn,
//   secondaryFn,
  closeIcon,
  content,
  titleContent,
  className,
  position = 'center', 
  buttons = [],
}) => {

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        cancelFn();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, cancelFn]);

  if (!open) return null;

  const getModalPosition = () => {
    switch (position) {
      case 'top-right':
        return 'modal-top-right';
      case 'top-left':
        return 'modal-top-left';
      case 'center-top':
        return 'modal-center-top';
      case 'center':
      default:
        return 'modal-center';
    }
  };

  return (
    <div className={`modal-overlay ${open ? 'open' : ''}`}>
      <div className={`modal-container ${getModalPosition()} ${className || ''}`}>
        <div className="modal-header">
          {titleContent && <h3>{titleContent}</h3>}
          <button className="modal-close-btn" onClick={cancelFn}>
            {closeIcon || 'X'}
          </button>
        </div>
        <div className="modal-body">{content}</div>
        <div className="modal-footer">
          {buttons.map((button, index) => (
            <button
              key={index}
              className={`modal-btn modal-btn-${button.type || 'primary'}`}
              onClick={button.onClick}
            >
              {button.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
