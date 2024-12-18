import React from "react";
import { NepaliDatePicker as Picker } from "nepali-datepicker-reactjs";
import "nepali-datepicker-reactjs/dist/index.css";
import { FaCalendarAlt } from "react-icons/fa";

interface NepaliDatePickerProps {
  label?: string;
  value: string; // Expecting a BS date string
  onChange: (value: string) => void;
  icon?: React.ReactNode;
}

const NepaliDatePicker: React.FC<NepaliDatePickerProps> = ({
  label = "Select Date (BS)",
  value,
  onChange,
  icon = <FaCalendarAlt />,
}) => {
  const handleDateChange = (value: string) => {
    onChange(value); // Directly pass BS date string
  };

  return (
    <div className="w-full">
      <div className="font-semibold pb-3">{label}</div>
      <div className="relative w-full">
        <Picker
          inputClassName="px-3 py-2 border border-gray-400 rounded-md transition duration-300 focus:border-blue-500 hover:border-blue-500 w-full pr-10 h-9"
          value={value}
          onChange={handleDateChange}
          options={{
            calenderLocale: "ne",
            valueLocale: "ne",
          }}
        />
        {/* Icon Positioned on the Right */}
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none">
          {icon}
        </div>
      </div>
    </div>
  );
};

export default NepaliDatePicker;
