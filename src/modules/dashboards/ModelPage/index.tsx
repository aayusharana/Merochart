// import React, { useState } from "react";
// import { FirstModel, SecondModel, ThirdModel, FourthModel } from "../../../shared/components/Modal/ModelSize";
// import { ModalView } from "../../../shared/components/Modal/ModelType";
// import { message } from "antd";
// import JayModal from "shared/components/Modal/JayModel";
// import AddIncomeForm from "../Financial/Income/IncomeForm/AddIncomeForm";


// const ModelPage: React.FC = () => {
//   const [isFirstModelOpen, setIsFirstModelOpen] = useState(false);
//   const [isSecondModelOpen, setIsSecondModelOpen] = useState(false);
//   const [isThirdModelOpen, setIsThirdModelOpen] = useState(false)
//   const [isFourthModelOpen, setFourthModelOpen] = useState(false)
//   const [modalOpen, setModalOpen] = useState(false);

//   return (
//     <>
//       <div style={{ display: "flex", gap: "10px" }}>
//         <button onClick={() => setIsFirstModelOpen(true)} style={{ backgroundColor: "green", display: "flex", cursor: 'pointer', borderRadius: "5px" }}><h2 style={{ color: "white" }}>info</h2></button>
//         <button onClick={() => setIsSecondModelOpen(true)} style={{ backgroundColor: "red", display: "flex", cursor: 'pointer', borderRadius: "5px" }}><h2 style={{ color: "white" }}>Open</h2></button>
//         <button onClick={() => setIsThirdModelOpen(true)} style={{ backgroundColor: "#007bff", display: "flex", cursor: 'pointer', borderRadius: "5px" }}><h2 style={{ color: "white" }}>Jay</h2></button>
//         <button onClick={() => setFourthModelOpen(true)} style={{ backgroundColor: "blue", display: "flex", cursor: 'pointer', borderRadius: "10px" }}><h2 style={{ color: "white" }}>Click here</h2></button>

//         <FirstModel isOpen={isFirstModelOpen} onClose={() => setIsFirstModelOpen(false)}>
//           <h1>Modal Heading here</h1>
//           <p>Modelss content .</p>
//         </FirstModel>

//         <SecondModel isOpen={isSecondModelOpen} onClose={() => setIsSecondModelOpen(false)}>
//           <h1>Medium </h1>
//           <p>This is the content of the second modal........</p>
//         </SecondModel>
//         <ThirdModel isOpen={isThirdModelOpen} onClose={() => setIsThirdModelOpen(false)}>
//           <h1>Medium </h1>
//           <p>This is the content of the second modal........</p>
//         </ThirdModel>
//         <FourthModel isOpen={isFourthModelOpen} onClose={() => setFourthModelOpen(false)}>
//           <h1>Medium </h1>
//           <p>This is the content of the second modal........</p>
//         </FourthModel>
//       </div>






//       <h1> Modal With Buttons</h1>

//       <div>
//         <button onClick={() => setModalOpen(true)} style={{ backgroundColor: "green", display: "flex", cursor: 'pointer', borderRadius: "5px" }}>
//           <h2 style={{ color: "white" }}>Click Me</h2>
//         </button>
//         <ModalView
//           open={modalOpen}
//           titleContent=" Modal Heading"
//           content={
//             <div> ITC PVT Ltd.
//               <p> First Paragraph </p>
//               <p> Second Paragraph </p>
//               <p> Third Paragraph </p>
//             </div>
//           }
          
//           cancelFn={() => setModalOpen(false)}
//           buttons={[
//             {
//               label: 'Cancel',
//               onClick: () => setModalOpen(false),
//               type: 'secondary',
//             },
//             {
//               label: 'Add',
//               onClick: () => { message.success("Successfully Saved"),
//               setModalOpen(false);
//             } ,
//               type: 'primary',
//             },
//             // {
//             //   label: 'Delete',
//             //   onClick: () => message.success("Successfully Deleted"),
//             //   type: 'danger',
//             // },
//           ]}
//         />
//       </div>

     




//     </>
//   );
// };

// export default ModelPage;
