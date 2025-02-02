import React from "react";
import { Form, Input } from "antd";

import { validationRules } from "./ValidationRules";

type InputFieldProps = {
  label: string;
  name?: string;
  required?: boolean;
  type?: "text" | "textarea" | "number" | "password" | "email" | "phonenumber";
  placeholder?: string;
  onChange: (value: string | number) => void;
  rules?: Array<any>;
  className?: string;
  value?: any;
};

const InputField: React.FC<InputFieldProps> = ({
  label,
  name,
  required = false,
  type,
  placeholder = "",
  onChange,
  rules = [],
  className = "",
  value,
  ...props
}) => {
  const displayLabel = (
    <span className="text-black font-semibold">
      {label}
      {required && <span className="text-red-500 ml-1 text-lg">*</span>}
    </span>
  );

  const baseRules = required ? [validationRules.required(label)] : [];
<<<<<<< HEAD
  //  const handleNumberChange =(e:React.ChangeEvent<HTMLInputElement>)=>{
  //   const numericValue = e.target.value.replace(/[^0-9]/g, "");
  //   onChange(Number(numericValue));
  //  }
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    let inputValue = e.target.value;
    if (type === "text") {
      inputValue = inputValue.replace(/[^a-zA-Z\s]/g, ""); // Remove non-alphabetical characters
    }
    if (type === "number") {
      inputValue = inputValue.replace(/[^0-9]/g, ""); // Remove non-numeric characters
      onChange(Number(inputValue));
    } else {
      onChange(inputValue);
    }
  };
=======
      //  const handleNumberChange =(e:React.ChangeEvent<HTMLInputElement>)=>{
      //   const numericValue = e.target.value.replace(/[^0-9]/g, "");
      //   onChange(Number(numericValue));
      //  }
      const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        let inputValue = e.target.value;
        if (type === "text") {
          inputValue = inputValue.replace(/[^a-zA-Z\s]/g, ""); // Remove non-alphabetical characters
        }
        if (type === "number") {
          inputValue = inputValue.replace(/[^0-9]/g, ""); // Remove non-numeric characters
          onChange(Number(inputValue));
        } else {
          onChange(inputValue);
        }
      };
>>>>>>> 5cd50cf (feat(advance screener):min max)

  return (
    <Form.Item
      label={displayLabel}
      name={name}
      // valuePropName={value}
      rules={[...baseRules, ...rules]}
    >
      {type === "textarea" ? (
        <Input.TextArea
          placeholder={placeholder}
          rows={4}
          name={name}
          // type={type}
          value={value}
          {...props}
          className={`${className} bg-gray-500 text-gray-200 border transition duration-300 focus:border-blue-500 hover:border-blue-500`}
          onChange={handleInputChange}
        />
      ) : (
        <Input
          type={type}
          placeholder={placeholder}
          {...props}
          value={value}
          name={name}
          className={`${className} text-gray-200 h-9 px-3 rounded-md transition duration-300 focus:border-blue-500 hover:border-blue-500`}
          onChange={handleInputChange}
        />
      )}
    </Form.Item>
  );
};

export default InputField;
