import React from "react";
import { Checkbox } from "antd";
import { CheckboxProps } from "antd/lib/checkbox";

type CustomCheckboxProps = {
  label: string;
  checked?: boolean;
  onChange?: CheckboxProps["onChange"];
  disabled?: boolean;
};

const CustomCheckbox: React.FC<CustomCheckboxProps> = ({
  label,
  checked = true,
  onChange,
  disabled = false,
}) => {
  return (
    <Checkbox 
    checked={checked} 
    onChange={onChange}
     disabled={disabled}>
      {label}
      
    </Checkbox>
  );
};

export default CustomCheckbox;
