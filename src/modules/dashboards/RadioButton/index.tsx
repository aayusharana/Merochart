import React, { useState } from "react";
import RadioButton from "../../../shared/components/RadioButton";

const RadioButtonDemoPage: React.FC = () => {
  const [selectedValue1, setSelectedValue1] = useState<string | number>(
    "option1"
  );
  const [selectedValue2, setSelectedValue2] = useState<string | number>(
    "optionA"
  );
  const [selectedValue3, setSelectedValue3] = useState<string | number>(
    "disabledOption"
  );

  const handleRadioChange1 = (value: string | number) => {
    setSelectedValue1(value);
    console.log("Radio Group 1 Selected Value:", value);
  };

  const handleRadioChange2 = (value: string | number) => {
    setSelectedValue2(value);
    console.log("Radio Group 2 Selected Value:", value);
  };

  const handleRadioChange3 = (value: string | number) => {
    setSelectedValue3(value);
    console.log("Disabled Radio Group Selected Value:", value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Basic Radio Button</h3>
      <RadioButton
        name="basic"
        options={[
          { label: "Option 1", value: "option1" },
          { label: "Option 2", value: "option2" },
          { label: "Option 3", value: "option3" },
        ]}
        value={selectedValue1}
        onChange={handleRadioChange1}
      />
      <br /> <br />
      <h3>Styled Radio Button Group</h3>
      <RadioButton
        name="styled-radio-group"
        options={[
          { label: "Option A", value: "optionA" },
          { label: "Option B", value: "optionB" },
        ]}
        value={selectedValue2}
        onChange={handleRadioChange2}
        style={{
          border: "1px solid #ccc",
          padding: "10px",
          borderRadius: "8px",
          backgroundColor: "#f9f9f9",
        }}
        className="custom-radio-group"
      />
      <br />
      <h3>Disabled Radio Button </h3>
      <RadioButton
        name="disabled-radio-group"
        options={[
          { label: "Disabled Option", value: "disabledOption" },
          { label: "Another Option", value: "anotherOption" },
        ]}
        value={selectedValue3}
        onChange={handleRadioChange3}
        disabled={true}
      />
      <br />
      <h3>Radio Button Group with ClassName</h3>
      <RadioButton
        name="class-radio-group"
        options={[
          { label: "Option X", value: "optionX" },
          { label: "Option Y", value: "optionY" },
        ]}
        value={selectedValue2}
        onChange={handleRadioChange2}
        className="my-radio-group"
      />
    </div>
  );
};

export default RadioButtonDemoPage;
