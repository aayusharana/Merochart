import React from "react";
import { DatePicker, Flex } from "antd";

const { RangePicker } = DatePicker;

interface CustomDatePickersProps {
  placeholder: string | [string, string];
  variant?: "filled" | "borderless" | "outlined";
}

const CustomDatePickers: React.FC<CustomDatePickersProps> = ({
  placeholder,
  variant,
}) => {
  return (
    <Flex gap={8}>
      <DatePicker
        placeholder={Array.isArray(placeholder) ? placeholder[0] : placeholder}
        variant={variant}
      />
      <RangePicker
        placeholder={
          Array.isArray(placeholder) ? placeholder : [placeholder, ""]
        }
        variant={variant}
      />
    </Flex>
  );
};

export default CustomDatePickers;
