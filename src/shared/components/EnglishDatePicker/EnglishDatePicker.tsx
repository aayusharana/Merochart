import React from "react";
import { InputWrapper, InputLabel, DateInput } from "./EnglishDatePicker.styles";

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
  </InputWrapper>
);

export default EnglishDatePicker;
