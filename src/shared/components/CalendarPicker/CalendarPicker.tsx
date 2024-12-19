import React, { useState } from "react";
import EnglishDatePicker from "../EnglishDatePicker/EnglishDatePicker";
import NepaliDatePicker from "../NepaliDatePicker/NepaliDatePicker";
import NepaliDate from "nepali-date-converter";
import { convertToEnglishNumerals, zeroPad, formatDate } from "../../../../src/utils/dateConversion";
import styled from "styled-components";
const CalendarContainer = styled.div<{ gap?: string; padding?: string;  }>`
  display: flex;
  gap: ${(props) => props.gap || "1rem"};
  padding: ${(props) => props.padding || "0"};
  align-items: center;
`;
interface CalendarPickerProps {
  showEnglishPicker?: boolean;
  showNepaliPicker?: boolean;
  onEnglishDateChange?: (adDate: string) => void;
  onNepaliDateChange?: (bsDate: string) => void;
  englishInitialDate?: string;
  nepaliInitialDate?: string;
  styles?: {
    gap?: string;
    padding?: string;
  };
}
const CalendarPicker: React.FC<CalendarPickerProps> = ({
  showEnglishPicker = true,
  showNepaliPicker = true,
  onEnglishDateChange,
  onNepaliDateChange,
  englishInitialDate = "",
  nepaliInitialDate = "",
  styles,
}) => {
  const [adDate, setAdDate] = useState<string>(englishInitialDate);
  const [bsDate, setBsDate] = useState<string>(nepaliInitialDate);
  const handleAdChange = (value: string) => {
    setAdDate(value);
    const nepaliDate = new NepaliDate(new Date(value)).getBS();
    const formattedBS = formatDate(nepaliDate.date, nepaliDate.month + 1, nepaliDate.year);
    setBsDate(formattedBS);
    if (onEnglishDateChange) {
      onEnglishDateChange(value);
    }
  };
  const handleBsChange = (value: string) => {
    const englishValue = convertToEnglishNumerals(value);
    const [year, month, day] = englishValue.split("-");
  
    if (year && month && day) {
      const nepaliMonth = parseInt(month, 10); // Month as 1-indexed
      const nepaliDay = parseInt(day, 10);
  
      console.log(`Parsed BS Date: year=${year}, month=${nepaliMonth}, day=${nepaliDay}`);
      
      try {
        const nepaliDate = new NepaliDate([parseInt(year, 10), nepaliMonth, nepaliDay]);
        console.log('NepaliDate instance created:', nepaliDate);
  
        const englishDate = nepaliDate.getAD();
        if (englishDate) {
          const convertedAD = `${englishDate?.year}-${zeroPad(englishDate.month + 1, 2)}-${zeroPad(englishDate.date, 2)}`;
          setAdDate(convertedAD);
          if (onNepaliDateChange) {
            onNepaliDateChange(value);
          }
        } else {
          console.error("Failed to convert Nepali date to AD.");
        }
      } catch (error) {
        console.error("Error converting Nepali date to AD:", error);
      }
    } else {
      console.error("Invalid Nepali date format.");
    }
  };
  
  
  
  
  
  return (
    <CalendarContainer gap={styles?.gap} padding={styles?.padding}>
      {showEnglishPicker && <EnglishDatePicker label="Choose Date (AD)" value={adDate} onChange={handleAdChange} />}
      {showNepaliPicker && <NepaliDatePicker label="Choose Date (BS)" value={bsDate} onChange={handleBsChange} />}
    </CalendarContainer>
  );
};
export default CalendarPicker;