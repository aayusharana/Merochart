import React from "react";
import { DatePicker } from "antd";
import dayjs from "dayjs";

interface EnglishDatePickerProps {
  selectedDate: Date | null;
  onDateChange: (date: Date) => void;
}

const EnglishDatePicker: React.FC<EnglishDatePickerProps> = ({ selectedDate, onDateChange }) => {
  const handleChange = (date: any) => {
    if (date) {
      onDateChange(date.toDate());
    }
  };

  return (
    <DatePicker
      value={selectedDate ? dayjs(selectedDate) : null}
      onChange={handleChange}
      format="YYYY-MM-DD"
      style={{ width: "100%" }}
    />
  );
};

export default EnglishDatePicker;
