import React from 'react';
import { StyledInputContainer, StyledLabel, StyledAntInput } from './index.styled';

interface InputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  addonBefore?: React.ReactNode;
  addonAfter?: React.ReactNode;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  allowClear?: boolean;
  name?: string;
}

const Input: React.FC<InputProps> = ({
  label,
  placeholder = '',
  value,
  onChange,
  name,
  type = 'text',
  error,
  required = false,
  disabled = false,
  addonBefore,
  addonAfter,
  prefix,
  suffix,
  allowClear = false,
}) => {
  return (
    <StyledInputContainer>
      {label && (
        <StyledLabel>
          {label} {required && <span className="text-red-500">*</span>}
        </StyledLabel>
      )}
      <StyledAntInput
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        addonBefore={addonBefore}
        addonAfter={addonAfter}
        prefix={prefix}
        suffix={suffix}
        allowClear={allowClear}
      />
      {error && <span className="text-red-500 text-sm mt-1">{error}</span>}
    </StyledInputContainer>
  );
};

export default Input;
