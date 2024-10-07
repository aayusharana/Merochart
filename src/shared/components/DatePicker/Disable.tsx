import React from "react";
import { DatePicker, Space } from "antd";
import type { GetProps } from "antd";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";

type RangePickerProps = GetProps<typeof DatePicker.RangePicker>;

dayjs.extend(customParseFormat);

const disabledDate: RangePickerProps["disabledDate"] = (current) => {
  // Can not select days before today and today
  return current && current < dayjs().endOf("day");
};

const Disable: React.FC = () => {
  return (
    <>
      <Space direction="vertical" size={12}>
        <DatePicker picker="month" disabledDate={disabledDate} />
      </Space>
    </>
  );
};

export default Disable;
