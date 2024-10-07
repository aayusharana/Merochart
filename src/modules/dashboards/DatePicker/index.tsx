import React from "react";
import { DatePickerProps, Space } from "antd";
import { DatePicker } from "antd";
import DatePickers from "../../../shared/components/DatePicker/DateRange";
import SwitchableCalendar from "../../../shared/components/DatePicker/SwitchablePicker";
import DateFormateY from "../../../shared/components/DatePicker/DateFormateY";
import DateFormateL from "../../../shared/components/DatePicker/DateFormateL";
import MaskFormate from "../../../shared/components/DatePicker/MaskFormate";
import Disable from "../../../shared/components/DatePicker/Disable";
import RedDisable from "../../../shared/components/DatePicker/RedDisable";
import RangeDate from "../../../shared/components/DatePicker/RangeDate";
import AllowEmptyDate from "../../../shared/components/DatePicker/AllowEmpty";
import PresetRangeDate from "../../../shared/components/DatePicker/PresetRangeDate";
import PersetRange from "../../../shared/components/DatePicker/PersetRange";
import CustomizePanel from "../../../shared/components/DatePicker/CustomizePanel";
import Status from "../../../shared/components/DatePicker/Status";
import CustomDatePickers from "../../../shared/components/DatePicker/Variants";

const { RangePicker } = DatePicker;

const App: React.FC = () => {
  const handleDateChange = () => {};

  const onChange: DatePickerProps["onChange"] = (date, dateString) => {
    console.log("Selected date:", date);
    console.log("Formatted date string:", dateString);
  };

  return (
    <>
      <Space direction="vertical">
        <h2>Basic</h2>

        <DatePickers DatePicker={DatePicker} pickerType="date" size="small" />
        <DatePickers DatePicker={DatePicker} pickerType="month" />

        <h2>Range Picker</h2>

        <RangePicker picker="date" />
        <RangePicker picker="month" />

        <h3>multiple</h3>
        <DatePickers
          DatePicker={DatePicker}
          pickerType="date"
          multiple={true}
        />

        <div>
          <h1>Select a Date or Time</h1>
          <SwitchableCalendar defaultType="date" onChange={handleDateChange} />
        </div>
        <div>
          <h1>Select a Date with Time</h1>
          <SwitchableCalendar
            defaultType="date"
            onChange={handleDateChange}
            showTime={true}
          />
        </div>
        <div>
          <h1>Need confirm</h1>
          <DatePicker onChange={onChange} needConfirm={true} />
        </div>
        <div>
          <h1>Year aagadi vako date picker</h1>
          <DateFormateY />
        </div>

        <div>
          <h1>Year paxadi vako date picker</h1>
          <DateFormateL />
        </div>

        <div>
          <h1>Mask formate(hrs,min,sec vako)</h1>
          <MaskFormate />
        </div>

        <div>
          <h1>Disabled wala </h1>
          <Disable />
        </div>

        <div>
          <h1>Disabled Red wala </h1>
          <RedDisable />
        </div>

        <div>
          <h1>Range Date </h1>
          <RangeDate />
        </div>

        <div>
          <h1>Allow Empty Date </h1>
          <AllowEmptyDate />
        </div>

        <div>
          <h1>preset Range date </h1>
          <PresetRangeDate />
        </div>

        <div>
          <h2>preset Range date </h2>
          <PersetRange />
        </div>

        <div>
          <h2>CustomizePanel </h2>
          <CustomizePanel />
        </div>

        <div>
          <h2>status </h2>
          <Status />
        </div>

        <div>
          <h2>Variants </h2>
          <CustomDatePickers placeholder="Outlined" variant="outlined" />
        </div>
      </Space>
    </>
  );
};

export default App;
