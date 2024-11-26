import React, { useState } from "react";
import { IconType } from "react-icons";
import "./Input.styled.css"; // CSS module for animations

interface InputProps {
  type: "text" | "email" | "password" | "number";
  label?: string;
  placeholder?: string;
  icon?: IconType;
  validators?: ((value: string) => string | null)[];
  errorMessage?: string; // Fallback if no validators are provided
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

    // Validate the value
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
    <div className={`relative flex flex-col w-full ${className}`} style={style}>
      {label && (
        <label className="mb-1 text-sm font-medium text-gray-700">{label}</label>
      )}
      <div
        className={`flex items-center border-2 rounded-md px-3 py-2 ${
          error && touched
            ? "border-red-500"
            : "border-gray-300 focus-within:border-blue-500"
        } transition-all`}
      >
        {Icon && <Icon className="mr-2 text-gray-400" />}
        <input
          type={type}
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder={placeholder}
          className="w-full outline-none text-sm text-gray-700 bg-transparent"
        />
      </div>
      {touched && error && (
        <span className="text-xs text-red-500 mt-1">{error}</span>
      )}
    </div>
  );
};

export default Input;
