import React from "react";
import { NepaliDatePicker as Picker } from "nepali-datepicker-reactjs";
import "nepali-datepicker-reactjs/dist/index.css";
import { InputWrapper, InputLabel } from "../EnglishDatePicker/EnglishDatePicker.styles";

interface NepaliDatePickerProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
}

const NepaliDatePicker: React.FC<NepaliDatePickerProps> = ({
  label = "Select Date (BS)",
  value,
  onChange,
}) => (
  <InputWrapper>
    <InputLabel>{label}</InputLabel>
    <Picker
      inputClassName="custom-input"
      value={value}
      onChange={onChange}
      options={{
        calenderLocale: "ne",
        valueLocale: "ne",
      }}
    />
  </InputWrapper>
);

export default NepaliDatePicker;
