import { useState } from "react";
import { useParams } from "react-router-dom";
import { Form, message } from "antd";

import InputField from "@components/ReusableInputs/InputFieldProps";
import { validationRules } from "@components/ReusableInputs/ValidationRules";
import Buttons from "@components/Button";
import jwtAxios from "@crema/services/auth/jwt-auth";

const ResetPassword = () => {
  const { uid, token } = useParams();
  const [formData, setFormData] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    const { password, confirmPassword } = formData;

    if (password !== confirmPassword) {
      message.error("Passwords do not match!");
      return;
    }

    if (password.length < 8) {
      message.error("Password must be at least 8 characters long!");
      return;
    }
    try {
      const { data } = await jwtAxios.post(
        `/api/auth/password/reset/confirm/${uid}/${token}`,
        {
          password,
          confirmPassword,
        }
      );
      message.success("Password reset successfully!");
      // Optionally, you can redirect the user to a login page or another route
    } catch (error) {
      console.error("Error resetting password:", error);
      message.error("Failed to reset password. Please try again.");
    }
  };
  return (
    <div>
      <Form onFinish={handleSubmit}>
        <InputField
          label="Password"
          name="password"
          type="password"
          required
          className=""
          placeholder="Enter Password"
          rules={[validationRules.password]}
          onChange={handleInputChange}
        />
        <InputField
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          required
          className=""
          placeholder="Confirm Password"
          rules={[validationRules.password]}
          onChange={handleInputChange}
        />
        <Buttons color="primary" label="Add" variant="" htmlType="submit" />
      </Form>
    </div>
  );
};

export default ResetPassword;
