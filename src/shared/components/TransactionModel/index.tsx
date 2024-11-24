// import React from 'react';
// import Buttons from '../Button';
// import { RxCross2 } from "react-icons/rx";

// interface ModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   children: React.ReactNode;
 
// }

// const TransactionModel: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
//   return isOpen ? (
//     <div className="fixed top-0 left-0 w-screen h-screen bg-black bg-opacity-70 flex justify-center items-center z-[999] animate-fadeIn">
//       <div className="relative rounded-lg p-6 ml-[180px] mt-[100px] shadow-lg w-3/4 h-[600px] bg-white flex flex-col ">
//         <Buttons 
//         type="link"
//           icon={<RxCross2 />}
//           onClick={onClose} 
//           className="absolute top-2.5 right-2.5 bg-transparent border-none text-xl cursor-pointer"
//         />
        
//         {children}

//         {/* <div className="flex flex-row space-x-4 mt-4 justify-end">
//           <Buttons
//             color="success"
//             label="Add"
//             variant=""
//             onClick={() => onSubmit("Add")} // Pass the desired tabName argument here
//           />
//           <Buttons
//             color="danger"
//             label="Cancel"
//             variant=""
//             onClick={onCancel}
//           />
//         </div> */}
//       </div>
//     </div>
//   ) : null;
// };

// export default TransactionModel;


import React from 'react';
import Buttons from '../Button';
import { RxCross2 } from "react-icons/rx";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const TransactionModel: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  return isOpen ? (
    <div className="fixed top-0 left-0 right-0 bottom-0 w-screen h-screen bg-opacity-70 bg-black backdrop-blur-sm flex justify-center items-center z-[999] animate-fadeIn">
      <div className="relative rounded-lg p-6 ml-[240px] mt-[100px] shadow-lg w-[1200px]  h-[620px] bg-white flex flex-col">
        <Buttons 
          type="link"
          icon={<RxCross2 />}
          onClick={onClose} 
          className="absolute top-2.5 right-2.5 bg-transparent border-none text-xl cursor-pointer"
        />
        
        {children}
      </div>
    </div>
  ) : null;
};

export default TransactionModel;
