import React from "react";

import { DatePicker, Space } from "antd";
import dayjs from "dayjs";
import type { Dayjs } from "dayjs";

const onChange = (date: Dayjs) => {
  if (date) {
    console.log("Date: ", date);
  } else {
    console.log("Clear");
  }
};

const PresetRangeDate: React.FC = () => (
  <Space direction="vertical" size={12}>
    <DatePicker
      presets={[
        { label: "Yesterday", value: dayjs().add(-1, "d") },
        { label: "Last Week", value: dayjs().add(-7, "d") },
        { label: "Last Month", value: dayjs().add(-1, "month") },
      ]}
      onChange={onChange}
    />
  </Space>
);

export default PresetRangeDate;
