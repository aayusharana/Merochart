import React, { useState } from "react";
import type { DatePickerProps, TimePickerProps } from "antd";
import { DatePicker, Select, Space, TimePicker, Button } from "antd";

const { Option } = Select;

type PickerType = "time" | "date" | "week" | "month" | "quarter" | "year";

interface SwitchableCalendarProps {
  defaultType?: PickerType;
  showTime?: boolean;
  needConfirm?: boolean;
  onChange?: (value: any, dateString: string | string[]) => void;
}

const PickerWithType: React.FC<{
  type: PickerType;
  onChange: DatePickerProps["onChange"] | TimePickerProps["onChange"];
  showTime?: boolean;
  needConfirm?: boolean;
}> = ({ type, onChange, showTime = false, needConfirm = false }) => {
  const [value, setValue] = useState<any>(null);

  const handleChange = (date: any, dateString: string | string[]) => {
    if (!needConfirm) {
      onChange?.(date, dateString);
    } else {
      setValue(date);
    }
  };

  const handleConfirm = () => {
    if (value) {
      const formattedValue = Array.isArray(value)
        ? value.map((v) => (v.format ? v.format() : v.toString()))
        : value.format
          ? value.format()
          : value.toString();

      onChange?.(value, formattedValue);
    }
  };

  if (type === "time") {
    return needConfirm ? (
      <Space>
        <TimePicker onChange={handleChange} />
        <Button onClick={handleConfirm} disabled={!value}>
          Confirm
        </Button>
      </Space>
    ) : (
      <TimePicker onChange={onChange} />
    );
  }

  return needConfirm ? (
    <Space>
      <DatePicker
        picker={type}
        onChange={handleChange}
        showTime={type === "date" ? showTime : false}
      />
      <Button onClick={handleConfirm} disabled={!value}>
        Confirm
      </Button>
    </Space>
  ) : (
    <DatePicker
      picker={type}
      onChange={onChange}
      showTime={type === "date" ? showTime : false}
    />
  );
};

const SwitchableCalendar: React.FC<SwitchableCalendarProps> = ({
  defaultType = "time",
  onChange,
  showTime = false,
  needConfirm = false,
}) => {
  const [type, setType] = useState<PickerType>(defaultType);

  return (
    <Space>
      <Select value={type} onChange={setType}>
        <Option value="time">Time</Option>
        <Option value="date">Date</Option>
        <Option value="week">Week</Option>
        <Option value="month">Month</Option>
        <Option value="quarter">Quarter</Option>
        <Option value="year">Year</Option>
      </Select>
      <PickerWithType
        type={type}
        onChange={onChange || ((value) => console.log(value))}
        showTime={showTime}
        needConfirm={needConfirm}
      />
    </Space>
  );
};

export default SwitchableCalendar;
