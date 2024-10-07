import React from "react";

import { DatePicker, Space } from "antd";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";

dayjs.extend(customParseFormat);


const dateFormat = "YYYY/MM/DD";

/** Manually entering any of the following formats will perform date parsing */
const App: React.FC = () => {
  return (
    <>
      <Space direction="vertical" size={12}>
        <DatePicker
          defaultValue={dayjs("2015/01/01", dateFormat)}
          format={dateFormat}
        />
      </Space>
    </>
  );
};

export default App;
