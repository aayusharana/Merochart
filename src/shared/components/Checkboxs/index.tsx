import React from 'react';
import { Checkbox, Form } from 'antd';
import { CheckboxChangeEvent } from 'antd/es/checkbox';

interface CheckboxFieldProps {
  label: string;
  name: string;
  checked: boolean;
  onChange: (e: CheckboxChangeEvent) => void; 
}

const Checkboxss: React.FC<CheckboxFieldProps> = ({ label, name, checked, onChange }) => {
  return (
    <Form.Item name={name} valuePropName="checked">
      <Checkbox checked={checked} onChange={onChange}>
        {label}
      </Checkbox>
    </Form.Item>
  );
};

export default Checkboxss;
