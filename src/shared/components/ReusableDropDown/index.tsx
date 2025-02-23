import { useState } from "react";
import Dropdown from "./Dropdown";

const ReusableDropDown = () => {
  const [selectedValue, setSelectedValue] = useState<string>("ANY");

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <Dropdown
        label="Choose an option"
        options={[
          { value: "ANY", label: "ANY" },
          { value: "option1", label: "Option 1" },
          { value: "option2", label: "Option 2" },
          { value: "option3", label: "Option 3" },
        ]}
        defaultValue="ANY"
        onSelect={setSelectedValue}
      />
    </div>
  );
};

export default ReusableDropDown;
