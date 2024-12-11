import React from "react";
import { InputWrapper, InputLabel, DateInput } from "../CalendarPicker/CalendarPicker.styles";
import { DatePicker } from 'antd';

interface EnglishDatePickerProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
}

const EnglishDatePicker: React.FC<EnglishDatePickerProps> = ({
  label = "Select Date (AD)",
  value,
  onChange,
}) => (
  <InputWrapper className=" ">
    <InputLabel>{label}</InputLabel>
    <DateInput
      type="date"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
    {/* <DatePicker
      value={value}
       onChange={onChange}
    /> */}
  </InputWrapper>
);

export default EnglishDatePicker;
