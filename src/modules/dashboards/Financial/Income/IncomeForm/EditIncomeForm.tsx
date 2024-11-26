import React, { useState } from "react";
import { message } from "antd";
import Input from "@components/Input";

interface EditIncomeFormProps {
  initialValues: any;
  onCancel: () => void;
  onSubmit: (values: any) => void;
}

const EditIncomeForm: React.FC<EditIncomeFormProps> = ({
  initialValues,
  onCancel,
  onSubmit,
}) => {
  const [formValues, setFormValues] = useState(initialValues);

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
    <>
    <div className="grid grid-cols-2 gap-2">
      {Object.keys(formValues).map((key) => (
        <Input
          key={key}
          name={key}
          type="text"
          placeholder={`Enter ${key}`}
          value={formValues[key]}
          onChange={handleInputChange}
        />
      ))}
     
    </div>
    <div className="flex gap-4 justify-end mt-2">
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
          Update
        </button>
      </div>
    </>
  );
};

export default EditIncomeForm;
