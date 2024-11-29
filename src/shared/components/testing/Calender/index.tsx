import React, { useState } from "react";
import { NepaliDatePicker } from "nepali-datepicker-reactjs";
import "nepali-datepicker-reactjs/dist/index.css";
import NepaliDate from "nepali-date-converter";
import { CalendarContainer, InputWrapper, InputLabel } from "./index.style";

interface NepaliCalendarProps {
  labelAD?: string;
  labelBS?: string;
  onDateChange?: (adDate: string, bsDate: string) => void;
}

const NepaliCalendar: React.FC<NepaliCalendarProps> = ({
  labelAD = "Select Date (AD)",
  labelBS = "Select Date (BS)",
  onDateChange,
}) => {
  const [adDate, setAdDate] = useState<string>("");
  const [bsDate, setBsDate] = useState<string>("");

  const handleAdChange = (value: string) => {
    setAdDate(value);

    const nepaliDate = new NepaliDate(new Date(value)).getBS();
    const convertedBS = `${nepaliDate.year}-${nepaliDate.month + 1}-${nepaliDate.date}`;
    setBsDate(convertedBS);

    if (onDateChange) {
      onDateChange(value, convertedBS);
    }
  };

  const handleBsChange = (value: string) => {
    setBsDate(value);

    const [year, month, day] = value.split("-").map(Number); 
    if (year && month && day) { 
      const englishDate = new NepaliDate([year, month - 1, day]).getAD(); 
      const convertedAD = englishDate.toISOString().split("T")[0];
      setAdDate(convertedAD);

      if (onDateChange) {
        onDateChange(convertedAD, value);
      }
    } else {
      console.error("Invalid BS date format:", value);
    }
  };

  return (
    <CalendarContainer>
      <InputWrapper>
        <InputLabel>{labelAD}</InputLabel>
        <input
          type="date"
          value={adDate}
          onChange={(e) => handleAdChange(e.target.value)}
          className="ad-input"
        />
      </InputWrapper>
      <InputWrapper>
        <InputLabel>{labelBS}</InputLabel>
        <NepaliDatePicker
          inputClassName="form-control"
          value={bsDate}
          onChange={(value: string) => handleBsChange(value)}
          options={{ calenderLocale: "ne", valueLocale: "en" }}
        />
      </InputWrapper>
    </CalendarContainer>
  );
};

export default NepaliCalendar;
