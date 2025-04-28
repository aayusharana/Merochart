import React from "react";
import { Form, Input } from "antd";
import { validationRules } from "./ValidationRules";

type InputFieldProps = {
  label: string;
  name?: string;
  required?: boolean;
  type?: "text" | "textarea" | "number" | "password" | "email" | "phonenumber";
  placeholder?: string;
  onChange?: (value: string | number) => void;
  rules?: Array<any>;
  className?: string;
  value?: string | number;
  readOnly?: boolean;
  min?: number;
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
  readOnly = false,
  min,
  ...props
}) => {
  const displayLabel = (
    <span className="text-black font-semibold">
      {label}
      {required && <span className="text-red-500 ml-1 text-lg">*</span>}
    </span>
  );

  const baseRules = required ? [validationRules.required(label)] : [];
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    let inputValue = e.target.value;

    if (type === "text") {
      inputValue = inputValue.replace(/[^a-zA-Z\s]/g, "");
    } else if (type === "number") {
      inputValue = inputValue.replace(/[^0-9.]/g, "");
    }

    if (onChange) {
      onChange(inputValue);
    }
  };

  return (
    <Form.Item
      label={displayLabel}
      // name={name}
      rules={[...baseRules, ...rules]}
    >
      {type === "textarea" ? (
        <Input.TextArea
          placeholder={placeholder}
          rows={4}
          name={name}
          // type={type}
          readOnly={readOnly}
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
          min={0}
          name={name}
          readOnly={readOnly}
          className={`${className} text-gray-200 h-9 px-3 rounded-md transition duration-300 focus:border-blue-500 hover:border-blue-500`}
          onChange={handleInputChange}
        />
      )}
    </Form.Item>
  );
};
export default InputField;
