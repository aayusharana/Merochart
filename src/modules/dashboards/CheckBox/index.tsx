import React from "react";
import CheckBoxComponents from "../../../shared/components/CheckBox"
import { Checkbox } from "antd";

const { CheckAll, CheckOne, MultiCheck } = CheckBoxComponents;
const { MaleFemaleCheck } = CheckBoxComponents;

const CheckboxPage: React.FC = () => {
  const checkboxOptions = ["Mathematic", "Science", "Computer"];
  const checkForfav = ["Apple Phone", "Mi Phone", " Samsung"];
  return (
    <div>
      <h1>Reusable Checkbox Components</h1>

      <CheckAll options={checkboxOptions} checkAllLabel="Select All Options" />

      <h1>single checkbox Components</h1>
      <CheckOne option="I agree with Tearm and condition" />
      <div>
        <h1>Choose Multiple options : </h1>
        <MultiCheck options={checkForfav} />
      </div>

      <div>
        <h1>Gender Selection Checkbox</h1>
        
        <MaleFemaleCheck maleLabel="Male" femaleLabel="Female" otherslabel="others" />
      </div>
      <div>
        <h1>here Is Disable CheckBox:</h1>
        <Checkbox defaultChecked={false} disabled />
        <br />
        <Checkbox indeterminate disabled />
        <br />
        <Checkbox defaultChecked disabled />
      </div>
    </div>
  );
};

export default CheckboxPage;





