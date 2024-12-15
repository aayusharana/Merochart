import React from "react";
import { NepaliDatePicker as Picker } from "nepali-datepicker-reactjs";
import "nepali-datepicker-reactjs/dist/index.css";
import { InputWrapper, InputLabel } from "../CalendarPicker/CalendarPicker.styles";
import "../testing/Calender/index.css";
import { FaCalendarAlt } from "react-icons/fa";
import { InputContainer } from "@components/testing/JayInput/index.styled";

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
