import React from "react";
import { Radio } from "antd";
import { StyledRadioGroup } from "./index.styled";

interface RadioButtonProps {
  name: string;
  options: Array<{ label: string; value: string | number }>;
  value?: string | number;
  onChange: (value: string | number) => void;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

const RadioButton: React.FC<RadioButtonProps> = ({
  name,
  options,
  value,
  onChange,
  disabled = false,
  className = "",
  style,
}) => {
  return (
    <StyledRadioGroup
      onChange={(e) => onChange(e.target.value)}
      value={value}
      disabled={disabled}
      className={className}
    >
      {options.map((option) => (
        <Radio
          key={option.value}
          value={option.value}
          style={style}
          name={name}
        >
          {option.label}
        </Radio>
      ))}
    </StyledRadioGroup>
  );
};

export default RadioButton;
