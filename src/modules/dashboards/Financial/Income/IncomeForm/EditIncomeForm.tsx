// import React, { useState } from "react";
// import { ModalView } from "@components/Modal/ModelType";
// import Input from "@components/Input";

// interface EditIncomeFormProps {
//   visible: boolean;
//   onClose: () => void;
//   onEdit: (data: any) => void;
//   initialValues: any;
// }

// const EditIncomeForm: React.FC<EditIncomeFormProps> = ({ visible, onClose, onEdit, initialValues }) => {
//   const [formValues, setFormValues] = useState(initialValues);

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFormValues({ ...formValues, [name]: value });
//   };

//   const handleEditIncome = () => {
//     onEdit(formValues);
//     onClose();
//   };

//   return (
//     <ModalView
//       open={visible}
//       titleContent="Edit Income"
//       content={
//         <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
//           <Input type="text" name="incomeTitle" value={formValues.incomeTitle} placeholder="Income Title" onChange={handleInputChange} />
//           <input type="text" name="account" value={formValues.account} placeholder="Account" onChange={handleInputChange} />
//           <input type="text" name="category" value={formValues.category} placeholder="Category" onChange={handleInputChange} />
//           <input type="number" name="amount" value={formValues.amount} placeholder="Amount" onChange={handleInputChange} />
//           <input type="date" name="receivedAD" value={formValues.receivedAD} placeholder="Received (A.D)" onChange={handleInputChange} />
//           <input type="text" name="receivedBS" value={formValues.receivedBS} placeholder="Received (B.S)" onChange={handleInputChange} />
//           <input type="text" name="paymentMethod" value={formValues.paymentMethod} placeholder="Payment Method" onChange={handleInputChange} />
//           <input type="text" name="payerName" value={formValues.payerName} placeholder="Payer Name" onChange={handleInputChange} />
//           <input type="file" name="attachments" value={formValues.attachments} placeholder="Attachments" onChange={handleInputChange} />
//         </div>
//       }
//       cancelFn={onClose}
//       buttons={[
//         { label: "Cancel", onClick: onClose, type: "secondary" },
//         { label: "Save", onClick: handleEditIncome, type: "primary" },
//       ]}
//     />
//   );
// };

// export default EditIncomeForm;
