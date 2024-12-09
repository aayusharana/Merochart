import React, { useState } from "react";
import { NepaliDatePicker } from "nepali-datepicker-reactjs";
import "nepali-datepicker-reactjs/dist/index.css";
import NepaliDate from "nepali-date-converter";
import {
  CalendarContainer,
  InputWrapper,
  InputLabel,
  DateInput,
} from "./index.style";
import "./index.css";

interface NepaliCalendarProps {
  labelAD?: string;
  labelBS?: string;
  onDateChange?: (adDate: string, bsDate: string) => void;
}

const convertToEnglishNumerals = (value: string): string => {
  const nepaliToEnglishMap: Record<string, string> = {
    "०": "0",
    "१": "1",
    "२": "2",
    "३": "3",
    "४": "4",
    "५": "5",
    "६": "6",
    "७": "7",
    "८": "8",
    "९": "9",
  };

  return value
    .split("")
    .map((char) => nepaliToEnglishMap[char] || char)
    .join("");
};

const zeroPad = (num: number, places: number): string =>
  String(num).padStart(places, "0");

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
    const formattedBS = formatDate(
      nepaliDate.date,
      nepaliDate.month + 1,
      nepaliDate.year
    );
    setBsDate(formattedBS);

    if (onDateChange) {
      onDateChange(value, formattedBS);
    }
  };

  const handleBsChange = (value: string) => {
    const englishValue = convertToEnglishNumerals(value);
    const [day, month, year] = englishValue.split("-");
    if (year && month && day) {
      const nepaliDate = new NepaliDate(`${year}/${month}/${day}`);
      const englishDate: any = nepaliDate.getAD();
      const convertedAD = `${englishDate?.year}-${zeroPad(
        englishDate.month+1,
        2
      )}-${zeroPad(englishDate.date, 2)}`;
      setAdDate(convertedAD);

      if (onDateChange) {
        onDateChange(convertedAD, value);
      }
    } else {
      console.error("Invalid BS date format:", value);
    }
  };

  const formatDate = (day: number, month: number, year: number): string => {
    const formattedDay = day < 10 ? `0${day}` : day;
    const formattedMonth = month < 10 ? `0${month}` : month;
    return `${year}-${formattedMonth}-${formattedDay}`;
  };

  return (
    <CalendarContainer>
      <InputWrapper>
        <InputLabel>{labelAD}</InputLabel>
        <DateInput
          type="date"
          value={adDate}
          onChange={(e) => handleAdChange(e.target.value)}
        />
      </InputWrapper>

      <InputWrapper>
        <InputLabel>{labelBS}</InputLabel>
        <NepaliDatePicker
          inputClassName="custom-input"
          value={bsDate}
          onChange={(value: string) => handleBsChange(value)}
          options={{
            calenderLocale: "ne",
            valueLocale: "ne",
          }}
        />
      </InputWrapper>
    </CalendarContainer>
  );
};

export default NepaliCalendar;
