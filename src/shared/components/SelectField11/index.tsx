import React from 'react';
import { Select, Form } from 'antd';

interface SelectFieldProps {
  label: string;
  name: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  rules?: any[];
}

const { Option } = Select;

const Selects: React.FC<SelectFieldProps> = ({ label, name, placeholder, value, onChange, options, rules }) => {
  return (
    <Form.Item label={label} name={name} rules={rules}>
      <Select
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{ width: '100%' }}
      >
        {options.map((option) => (
          <Option key={option.value} value={option.value}>
            {option.label}
          </Option>
        ))}
      </Select>
    </Form.Item>
  );
};

export default Selects;
