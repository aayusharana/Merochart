import React from "react";
import { DatePicker, DatePickerProps, RangePickerProps } from "antd";

interface DatePickersProps {
  value?: DatePickerProps["value"];
  onChange?: DatePickerProps["onChange"];
  pickerType?: "date" | "week" | "month" | "quarter" | "year";
  size?: "large" | "middle" | "small";
  range?: boolean;
  rangeValue?: RangePickerProps["value"];
  onRangeChange?: RangePickerProps["onChange"];
  placeholder?: string | [string, string];
  disabled?: boolean;
  style?: React.CSSProperties;
}

const DatePickers: React.FC<DatePickersProps> = ({
  value,
  onChange,
  pickerType = "date",
  size = "middle",
  range = false,
  rangeValue,
  onRangeChange,
  placeholder,
  disabled = false,
  style,
}) => {
  return (
    <div style={style}>
      {range ? (
        <DatePicker.RangePicker
          picker={pickerType}
          size={size}
          value={rangeValue}
          onChange={onRangeChange}
          placeholder={
            placeholder instanceof Array ? placeholder : ["Start Date", "End Date"]
          }
          disabled={disabled}
          style={{ width: "100%" }}
        />
      ) : (
        <DatePicker
          picker={pickerType}
          size={size}
          value={value}
          onChange={onChange}
          placeholder={typeof placeholder === "string" ? placeholder : "Select Date"}
          disabled={disabled}
          style={{ width: "100%" }}
        />
      )}
    </div>
  );
};

export default DatePickers;
