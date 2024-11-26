import React, { useState } from "react";
import { message } from "antd";
import Input from "@components/Input";

interface FormValues {
  incomeTitle: string;
  account: string;
  category: string;
  amount: string;
  recivedAD: string;
  recivedBS: string;
  paymentMethod: string;
  payerName: string;
  attachments: string;
}

interface AddIncomeFormProps {
  onCancel: () => void;
  onSubmit: (values: FormValues) => void;
}

const AddIncomeForm: React.FC<AddIncomeFormProps> = ({ onCancel, onSubmit }) => {
  const [formValues, setFormValues] = useState<FormValues>({
    incomeTitle: "",
    account: "",
    category: "",
    amount: "",
    recivedAD: "",
    recivedBS: "",
    paymentMethod: "",
    payerName: "",
    attachments: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  };

  const handleFormSubmit = () => {
    if (Object.values(formValues).some((value) => !value)) {
      message.error("Please fill all fields.");
      return;
    }
    onSubmit(formValues); 
  };

  return (
    <div className="grid grid-cols-2 gap-2">
      {(Object.keys(formValues) as Array<keyof FormValues>).map((key) => (
        <Input
          key={key}
          name={key}
          type="text"
          placeholder={`Enter ${key}`}
          value={formValues[key]}
          onChange={handleInputChange}
        />
      ))}
      <span className=" flex-col">
        <div className="flex gap-4 p-3">
          <button
            onClick={onCancel}
            className="bg-gray-400 text-white rounded-md p-2"
          >
            Cancel
          </button>
          <button
            onClick={handleFormSubmit}
            className="bg-green-400 text-white rounded-md p-2"
          >
            Save
          </button>
        </div>
      </span>
    </div>
  );
};

export default AddIncomeForm;
