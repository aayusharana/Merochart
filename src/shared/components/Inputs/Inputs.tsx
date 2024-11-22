import React from 'react';

interface FormInputProps {
  label: string;
  required?: boolean;
  placeholder?: string;
  icon?: React.ReactNode;
  name: string;
  type?: string;
  value?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Inputs: React.FC<FormInputProps> = ({
  label,
  required = false,
  placeholder,
  icon,
  name,
  type = 'text',
  value,
  onChange,
}) => {
  return (
    <div className="flex flex-col space-y-1">
      <label className="font-semibold">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="flex items-center border border-gray-300 rounded-md focus-within:ring-2 focus-within:ring-blue-500">
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="flex-1 px-3 py-2 text-sm border-none rounded-md focus:outline-none focus:ring-0"
        />
        {icon && <div className="px-3 text-gray-500">{icon}</div>}
      </div>
    </div>
  );
};

export default Inputs;
