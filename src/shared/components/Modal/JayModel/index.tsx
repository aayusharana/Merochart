import React, { useEffect } from "react";
import {
  Overlay,
  ModalContainer,
  ModalHeader,
  ModalFooter,
} from "./index.styled";
import { RxCross2 } from "react-icons/rx";

interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  type: "primary" | "secondary";
  style?: any;
}

interface ModalProps {
  open: boolean;
  cancelFn?: () => void;
  titleContent?: React.ReactNode;
  content?: React.ReactNode;
  buttons?: ButtonProps[];
  width?: string;
  height?: string;
  position?: "center" | "top" | "bottom";
}

const Modal: React.FC<ModalProps> = ({
  open,
  cancelFn,
  titleContent,
  content,
  buttons,
  width,
  height,

  position = "center",
}) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && cancelFn) cancelFn();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [cancelFn]);

  if (!open) return null;

  console.log({ buttons });

  return (
    <Overlay>
      <ModalContainer width={width} height={height} data-position={position}>
        <ModalHeader>
         
          {titleContent}
          <button onClick={cancelFn} aria-label="Close Modal">
            {<RxCross2 />}
          </button>
        </ModalHeader>
        <div>{content}</div>
        <ModalFooter>
          {buttons?.map((btn, index) => (
            <button
              key={index}
              onClick={btn.onClick}
              // className={`btn-${btn.type}`}
              className="bg-[#007bff] text-white hover:bg-[#0056b3] disabled:bg-gray-400 disabled:cursor-not-allowed"
              disabled={btn.disabled}
              style={btn.style}
            >
              {btn.label}
            </button>
          ))}
        </ModalFooter>
      </ModalContainer>
    </Overlay>
  );
};

export default Modal;
