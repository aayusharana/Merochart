import React from "react";
import { StyledModal, StyledModalFooter, StyledModalHeader, StyledOverlay } from "./index.styled";
import { RxCross2 } from "react-icons/rx";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  // buttons?: {
  //   label: string;
  //   onClick: () => void;
    // type: string;
  // }[];
}

 export const FirstModel: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {

  return isOpen ? (
    <StyledOverlay>
      <StyledModal size="medium">
        <button className="close-button" onClick={onClose}><RxCross2 /></button>
        {children}

      </StyledModal>
      
    </StyledOverlay>
  ) : null;
};

export const SecondModel: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {

  return isOpen ? (
    <StyledOverlay>
      <StyledModal size="small">
        <button className="close-button" onClick={onClose}><RxCross2 /></button>
        {children}
      </StyledModal>
    </StyledOverlay>
  ) : null;
};

export const ThirdModel: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {

  return isOpen ? (
    <StyledOverlay>
      <StyledModal size="large">
        <button className="close-button" onClick={onClose}>{<RxCross2/>}</button>
        {children}
      </StyledModal>
      <StyledModalHeader></StyledModalHeader>
      <StyledModalFooter></StyledModalFooter>
    </StyledOverlay>
  ) : null;
};

export const FourthModel: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {

  return isOpen ? (

    <StyledOverlay>
      <StyledModal size="extra-large">
        <button className="close-button" onClick={onClose} ><RxCross2 /></button>
        {children}
      </StyledModal>
      <StyledModalHeader></StyledModalHeader>
      <StyledModalFooter></StyledModalFooter>
    </StyledOverlay>
  ) : null;
};


// export const FourthModel: React.FC<ModalProps> = ({ isOpen, onClose, children, buttons }) => {
//   return isOpen ? (
//     <StyledOverlay>
//       <StyledModal size="extra-large">
//         <button className="close-button" onClick={onClose}><RxCross2 /></button>
//         {children}
//         {buttons && (
//           <StyledModalFooter>
//             {buttons.map((button, index) => (
//               <button key={index} onClick={button.onClick} >
//                 {button.label}
//               </button>
//             ))}
//           </StyledModalFooter>
//         )}
//       </StyledModal>
//       <StyledModalHeader></StyledModalHeader>
//       <StyledModalFooter></StyledModalFooter>
//     </StyledOverlay>
//   ) : null;
// };


