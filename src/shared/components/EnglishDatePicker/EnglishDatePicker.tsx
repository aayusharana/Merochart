import React from "react";
import { DatePicker as Picker } from "antd";
import dayjs, { Dayjs } from "dayjs";

interface EnglishDatePickerProps {
  label?: string;
  value: string; 
  onChange: (value: string) => void; 
  className?: string;
  required?: boolean;
}

const EnglishDatePicker: React.FC<EnglishDatePickerProps> = ({
  label = "Select Date (AD)",
  value,
  onChange,
  className,
  required = false,
  ...props
}) => {
  const handleDateChange = (date: Dayjs | null) => {
    if (date) {
      onChange(date.format("YYYY-MM-DD")); 
    } else {
      onChange(""); 
    }
  };
  const displayLabel = (
    <span className="text-black font-semibold">
      {label}
      {required && <span className="text-red-500 ml-1 text-lg">*</span>}
    </span>
  );

  return (
    <div className="w-full">
      <div className="font-semibold pb-3">{displayLabel}</div>
      <Picker
        value={value ? dayjs(value) : null} 
        onChange={handleDateChange}
        format="YYYY-MM-DD"
        {...props}
        className={`bg-gray-500 text-gray-200 border border-gray-400 h-9 px-3 rounded-md transition duration-300 focus:border-blue-500 hover:border-blue-500 w-full ${className}`}
      />
    </div>
  );
};

export default EnglishDatePicker;
