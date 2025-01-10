import React, { useState } from "react";
import CustomCheckbox from "./CustomCheckbox";
import { Form } from "antd";

const Checkbox: React.FC = () => {
  const [isChecked, setIsChecked] = useState(false);

  const handleCheckboxChange = (checked: boolean) => {
    console.log(`Checked: ${checked}`);
    setIsChecked(checked);
  };

  return (
    <div>
      <Form.Item>
        <CustomCheckbox
          label="I agree to the terms and conditions"
          checked={isChecked}
          onChange={handleCheckboxChange}
         
        />
      </Form.Item>
    </div>
  );
};

export default Checkbox;
