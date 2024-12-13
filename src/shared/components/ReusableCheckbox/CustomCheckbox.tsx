import React from 'react';
import { Checkbox } from 'antd';
import type { CheckboxProps } from 'antd';

interface CustomCheckboxProps extends CheckboxProps {
  label: string; 
}

const CustomCheckbox: React.FC<CustomCheckboxProps> = ({ label, ...rest }) => {
  return <Checkbox {...rest}>{label}</Checkbox>;
};

export default CustomCheckbox;
