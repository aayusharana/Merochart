import React from "react";
import { DatePicker, Space } from "antd";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";

dayjs.extend(customParseFormat);

const dateFormat = "YYYY-MM-DD";

const RedDisable: React.FC = () => {
  return (
    <Space direction="vertical" size={12}>
      <DatePicker defaultValue={dayjs("2015-06-06", dateFormat)} disabled />
      <DatePicker
        picker="month"
        defaultValue={dayjs("2015-06", "YYYY-MM")}
        disabled
      />
    </Space>
  );
};

export default RedDisable;
