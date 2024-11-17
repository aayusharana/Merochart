import React from "react";
import { Input, Form, FormInstance } from "antd";

interface InputFieldProps {
  label: string;
  name: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  rules?: any[];
  type?: "text" | "password" | "number" | "email" | "tel" | "url";
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  name,
  placeholder,
  value,
  onChange,
  rules = [],
  type = "text",
}) => (
  <Form.Item label={label} name={name} rules={rules}>
    <Input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  </Form.Item>
);

interface ValidationRules {
  required: { required: boolean; message: string };
  word?: { pattern: RegExp; message: string };
  number?: { pattern: RegExp; message: string };
  email?: { type: "email"; message: string };
}

interface InputsProps {
  form: FormInstance;
  inputValues: { [key: string]: string };
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  validationRules: ValidationRules;
}

const Inputs: React.FC<InputsProps> = ({
  form,
  inputValues,
  handleInputChange,
  validationRules,
}) => (
  <Form form={form} layout="vertical">

    <InputField
      label="Name"
      name="name"
      placeholder="Enter your name"
      value={inputValues.name}
      onChange={handleInputChange}
      rules={[validationRules.required, validationRules.word]}
    />

    
    <InputField
      label="Number"
      name="number"
      placeholder="Enter amount"
      value={inputValues.number}
      onChange={handleInputChange}
      type="number"
      rules={[validationRules.required, validationRules.number]}
    />

    <InputField
      label="Email"
      name="email"
      placeholder="Enter your email"
      value={inputValues.email}
      onChange={handleInputChange}
      type="email"
      rules={[validationRules.required, validationRules.email]}
    />
  </Form>
);

export default Inputs;
