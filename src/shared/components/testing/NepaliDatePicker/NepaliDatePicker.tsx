import React, { useEffect, useRef } from "react";

interface NepaliDatePickerProps {
  selectedDate: { year: number; month: number; day: number } | null;
  onDateChange: (date: { year: number; month: number; day: number }) => void;
}

const NepaliDatePicker: React.FC<NepaliDatePickerProps> = ({ selectedDate, onDateChange }) => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (inputRef.current) {

      (window as any).$(`${inputRef.current}`).nepaliDatePicker({
        dateFormat: "%y-%m-%d",

        closeOnDateSelect: true,
        onChange: (date: string) => {
          const [year, month, day] = date.split("-").map(Number);
          onDateChange({ year, month, day });
        },
      });
    }
  }, [onDateChange]);

  useEffect(() => {
    if (selectedDate && inputRef.current) {
      const formattedDate = `${selectedDate.year}-${selectedDate.month}-${selectedDate.day}`;
      (inputRef.current as HTMLInputElement).value = formattedDate;
    }
  }, [selectedDate]);

  return <input type="text" ref={inputRef} className="nepali-date-picker" placeholder="Select Nepali Date" />;
};

export default NepaliDatePicker;