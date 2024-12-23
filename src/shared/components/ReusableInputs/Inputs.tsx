import React, { useState } from "react";
import { Form, Button } from "antd";
import InputField from "./InputFieldProps";
import { validationRules } from "./ValidationRules";

const Inputs: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    remark: "",
    age: 0,
  });

  const handleInputChange = (field: string, value: string | number) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <Form
      layout="vertical"
      requiredMark={false}
      onFinish={() => console.log("Form Submitted: ", formData)}
    >
      <div className="grid grid-cols-2 gap-x-6">
      
        <InputField
          label="First Name"
          name="firstName"
          required
          className=""
          placeholder="Enter First Name"
          onChange={(value) => handleInputChange("firstName", value)}
        />

        <InputField
          label="Last Name"
          name="lastName"
          required
          className=""
          placeholder="Enter Last Name"
          onChange={(value) => handleInputChange("lastName", value)}
        />

        <InputField
          label="Number"
          name="Number"
          type="number"
          required
          className=""
          placeholder="Enter Number"
          onChange={(value) => handleInputChange("age", value)}
        />
        <InputField
          label="Phone Number"
          name="phoneNumber"
          type="number"
          required
          className=""
          placeholder="Enter Phone Number"
          rules={[validationRules.phoneNumber]}
          onChange={(value) => handleInputChange("phoneNumber", value)}
        />
        <InputField
          label="Password"
          name="password"
          type="password"
          required
          className=""
          placeholder="Enter Password"
          rules={[validationRules.password]}
          onChange={(value) => handleInputChange("password", value)}
        />
        <InputField
          label="Remark"
          name="remark"
          type="textarea"
          className=""
          placeholder="Enter Remarks"
          onChange={(value) => handleInputChange("remark", value)}
        />
      </div>

      <Button
        type="primary"
        htmlType="submit"
        style={{
          marginTop: "16px",
          backgroundColor: "#007acc",
          border: "none",
        }}
      >
        Submit
      </Button>
    </Form>
  );
};

export default Inputs;
