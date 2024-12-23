import React, { useState } from "react";
import Input from "@components/Input";

interface EditIncomeFormProps {
  initialValues: any;
  onCancel: () => void;
  onSubmit: (values: any) => void;
}

const EditIncomeForm: React.FC<EditIncomeFormProps> = ({
  initialValues,
 
}) => {
  const [formValues, setFormValues] = useState(initialValues);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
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
   
    </>
  );
};

export default EditIncomeForm;
