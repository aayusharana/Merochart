// // 

// import React from "react";
// import { DatePicker } from 'antd';
// import { DateInput } from "@components/CalendarPicker/CalendarPicker.styles";
// import { Label } from "recharts";

// interface EnglishDatePickerProps {
//   label?: string;
//   value: string;
//   onChange: (value: string) => void;
// }

// const EnglishDatePicker: React.FC<EnglishDatePickerProps> = ({
//   label = "Select Date (AD)",
//   value,
//   onChange,
// }) => (
//   <div className=" ">
//     <div className="font-semibold pb-2">{label}</div>
//     <DatePicker
//       className="date-picker w-full h-[36px]"
//       format="DD-MM-YYYY"
//       type="date"
//       value={value}
//       onChange={onChange}
//     />
//     {/* <DatePicker
//       value={value}
//        onChange={onChange}
//     /> */}
//   </div>
// );

// export default EnglishDatePicker;


// import React from "react";
// import { InputWrapper, InputLabel, DateInput } from "../CalendarPicker/CalendarPicker.styles";
// import { DatePicker as Picker } from 'antd';
// interface EnglishDatePickerProps {
//   label?: string;
//   value: string;
//   onChange: (value: string) => void;
//   className?: string;
// }
// const EnglishDatePicker: React.FC<EnglishDatePickerProps> = ({
//   label = "Select Date (AD)",
//   value,
//   onChange,
//   className,
// }) => (
//   <div className=" ">
//    <div className="font-semibold pb-2">{label}</div>
//     <Picker
//       type="date"
//       value={value}
//       onChange={onChange}
//       className={`w-full h-[36px] px-3 py-2 border rounded-lg ${className}`}
//     />
//  </div>
// );
// export default EnglishDatePicker;









import React from "react";
import { DatePicker as Picker } from "antd";
import dayjs, { Dayjs } from "dayjs";

interface EnglishDatePickerProps {
  label?: string;
  value: string; // Expecting a formatted date string (YYYY-MM-DD)
  onChange: (value: string) => void; // Callback expects a string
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
      onChange(date.format("YYYY-MM-DD")); // Format Dayjs to string
    } else {
      onChange(""); // Clear the value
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
