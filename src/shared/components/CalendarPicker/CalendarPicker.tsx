// import React, { useState } from "react";
// import EnglishDatePicker from "../EnglishDatePicker";
// import NepaliDatePicker from "../NepaliDatePicker";
// import NepaliDate from "nepali-date-converter";
// import { convertToEnglishNumerals, zeroPad, formatDate } from "../../../../src/utils/dateConversion";
// import styled from "styled-components";

// const CalendarContainer = styled.div<{ gap?: string; padding?: string }>`
//   display: flex;
//   gap: ${(props) => props.gap || "1rem"};
//   padding: ${(props) => props.padding || "0"};
//   align-items: center;
// `;

// interface CalendarPickerProps {
//   labelAD?: string;
//   labelBS?: string;
//   onDateChange?: (adDate: string, bsDate: string) => void;
//   initialAdDate?: string;
//   initialBsDate?: string;
//   showEnglishPicker?: boolean;
//   showNepaliPicker?: boolean;
//   styles?: {
//     gap?: string;
//     padding?: string;
//   };
// }

// const CalendarPicker: React.FC<CalendarPickerProps> = ({
//   labelAD = "Select Date (AD)",
//   labelBS = "Select Date (BS)",
//   onDateChange,
//   initialAdDate = "",
//   initialBsDate = "",
//   showEnglishPicker = true,
//   showNepaliPicker = true,
//   styles,
// }) => {
//   const [adDate, setAdDate] = useState<string>(initialAdDate);
//   const [bsDate, setBsDate] = useState<string>(initialBsDate);

//   const handleAdChange = (value: string) => {
//     setAdDate(value);

//     const nepaliDate = new NepaliDate(new Date(value)).getBS();
//     const formattedBS = formatDate(nepaliDate.date, nepaliDate.month + 1, nepaliDate.year);
//     setBsDate(formattedBS);

//     if (onDateChange) {
//       onDateChange(value, formattedBS);
//     }
//   };

//   const handleBsChange = (value: string) => {
//     const englishValue = convertToEnglishNumerals(value);
//     const [day, month, year] = englishValue.split("-");
//     if (year && month && day) {
//       const nepaliDate = new NepaliDate(`${year}/${month}/${day}`);
//       const englishDate: any = nepaliDate.getAD();
//       const convertedAD = `${englishDate?.year}-${zeroPad(englishDate.month + 1, 2)}-${zeroPad(englishDate.date, 2)}`;
//       setAdDate(convertedAD);

//       if (onDateChange) {
//         onDateChange(convertedAD, value);
//       }
//     }
//   };

//   return (
//     <CalendarContainer gap={styles?.gap} padding={styles?.padding} className="" >
//       {showEnglishPicker && <EnglishDatePicker label={labelAD} value={adDate} onChange={handleAdChange} />}
//       {showNepaliPicker && <NepaliDatePicker label={labelBS} value={bsDate} onChange={handleBsChange} />}
//     </CalendarContainer>
//   );
// };

// export default CalendarPicker;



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
    const [year, month , day] = englishValue.split("-");
    if (year && month && day) {
      const nepaliDate = new NepaliDate(`${year}/${month}/${day}`);
      const englishDate: any = nepaliDate.getAD();
      const convertedAD = `${englishDate?.year}-${zeroPad(englishDate.month + 1, 2)}-${zeroPad(englishDate.date, 2)}`;
      setAdDate(convertedAD);

      if (onNepaliDateChange) {
        onNepaliDateChange(value);
      }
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
