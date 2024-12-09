import React from "react";
import { Form, Input } from "antd";

type InputFieldProps = {
  label: string;
  name: string;
  required?: boolean;
  type?: "text" | "textarea" | "number";
  placeholder?: string;
  onChange: (value: string | number) => void;
  rules?: Array<any>;
};

const InputField: React.FC<InputFieldProps> = ({
  label,
  name,
  required = false,
  type = "text",
  placeholder = "",
  onChange,
  rules = [],
}) => {
  const displayLabel = (
    <span className="text-black font-semibold">
      {label}
      {required && <span className="text-red-500"> *</span>}
    </span>
  );

  const baseRules = required
    ? [{ required: true, message: `Please enter ${label.toLowerCase()}!` }]
    : [];

  return (
    <Form.Item
      label={displayLabel}
      name={name}
      rules={[...baseRules, ...rules]}
      className="mb-4"
    >
      {type === "textarea" ? (
        <Input.TextArea
          placeholder={placeholder}
          rows={4}
          className="bg-gray-500 text-gray-200 border border-gray-400 transition duration-300 focus:border-blue-500 hover:border-blue-500"
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <Input
          type={type === "number" ? "number" : "text"}
          placeholder={placeholder}
          className="bg-gray-500 text-gray-200 border border-gray-400 h-9 px-3 rounded-md transition duration-300 focus:border-blue-500 hover:border-blue-500"
          onChange={(e) =>
            onChange(type === "number" ? Number(e.target.value) : e.target.value)
          }
        />
      )}
    </Form.Item>
  );
};

export default InputField;
