import React, { useState } from "react";
import { CheckboxChangeEvent } from "antd/lib/checkbox";
import CustomCheckbox from "./CustomCheckbox";

const Checkbox: React.FC = () => {
  const [isChecked, setIsChecked] = useState(false);

  const handleCheckboxChange = (e: CheckboxChangeEvent) => {
    console.log(`Checked: ${e.target.checked}`);
    setIsChecked(e.target.checked);
  };

  return (
    <div>
      <CustomCheckbox
        label="I agree to the terms and conditions"
        checked={isChecked}
        onChange={handleCheckboxChange}
      />
    </div>
  );
};

export default Checkbox;
