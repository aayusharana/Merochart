import React, { useState } from "react";
import { IconType } from "react-icons";
import {
  InputWrapper,
  Label,
  InputContainer,
  StyledInput,
  ErrorMessage,
} from "./index.styled";

interface InputProps {
  type: "text" | "email" | "password" | "number";
  label?: string;
  placeholder?: string;
  icon?: IconType;
  validators?: ((value: string) => string | null)[];
  errorMessage?: string;
  className?: string;
  style?: React.CSSProperties;
  value?: string;
  onChange?: (value: string) => void;
}

const Input: React.FC<InputProps> = ({
  type,
  label,
  placeholder,
  icon: Icon,
  validators = [],
  errorMessage,
  className = "",
  style,
  value: controlledValue,
  onChange,
}) => {
  const [value, setValue] = useState(controlledValue || "");
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    if (onChange) onChange(newValue);

    for (const validator of validators) {
      const validationError = validator(newValue);
      if (validationError) {
        setError(validationError);
        return;
      }
    }
    setError(null);
  };

  const handleBlur = () => {
    setTouched(true);
  };

  return (
    <InputWrapper className={className} style={style}>
      {label && <Label>{label}</Label>}
      <InputContainer hasError={!!error && touched}>
        {Icon && <Icon className="mr-2 text-gray-400" />}
        <StyledInput
          type={type}
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder={placeholder}
        />
      </InputContainer>
      {touched && error && <ErrorMessage>{error}</ErrorMessage>}
    </InputWrapper>
  );
};

export default Input;
