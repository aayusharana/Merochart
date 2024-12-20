import React from "react";
import { Checkbox } from "antd";
import { CheckboxChangeEvent } from "antd/lib/checkbox";

type CustomCheckboxProps = {
  label: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void; 
  disabled?: boolean;
  className: any,
  name?: string
};

const CustomCheckbox: React.FC<CustomCheckboxProps> = ({
  label,
  checked = true,
  onChange,
  disabled = false,
  className,
  name,
  ...props
}) => {
  
  const handleChange = (e: CheckboxChangeEvent) => {
    onChange?.(e.target.checked);
  };

  return (
    <Checkbox checked={checked} name={name} className={`${className}`} {...props} onChange={handleChange} disabled={disabled}>
      {label}
    </Checkbox>
  );
};

export default CustomCheckbox;
