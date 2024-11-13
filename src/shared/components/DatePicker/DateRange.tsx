import React from "react";
import { DatePickerProps } from "antd";
import { RangePickerProps } from "antd/es/date-picker";

interface DatePickersProps {
  DatePicker: React.FC<DatePickerProps>;
  RangePicker?: React.FC<RangePickerProps>;
  multiple?: boolean;
  pickerType?: "date" | "week" | "month" | "quarter" | "year";
  size?: "large" | "middle" | "small";

}

const onChange: DatePickerProps["onChange"] = (date, dateString) => {
  console.log("Selected date:", date);
  console.log("Formatted date string:", dateString);
};

const DatePickers: React.FC<DatePickersProps> = ({
  DatePicker,
  RangePicker,
  pickerType = "date",
  multiple = false,
   size = "middle",
}: DatePickersProps) => {
  return (
    <div>
      <DatePicker onChange={onChange} picker={pickerType} multiple={multiple} size={size} />

      {RangePicker && <RangePicker picker={pickerType} size={size} />}
    </div>
  );
};

export default DatePickers;



