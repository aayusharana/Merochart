import React, { useState } from "react";
// import { validateEmail, validatePassword } from "../components/Validation/validators";
import { FaUser, FaLock } from "react-icons/fa";
import Input from "../JayInput";
import { validateEmail, validatePassword } from "../Validation/validators";

const FormPage: React.FC = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleInputChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitted Data:", formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className=" bg-white flex flex-col items-center w-full max-w-md mx-auto p-4 border rounded-lg shadow"
    >
      <h1 className="mb-4 text-xl font-semibold text-gray-800">Login Form</h1>

      <Input
        type="email"
        label="Email Address"
        placeholder="Enter your email"
        icon={FaUser}
        validators={[validateEmail]}
        value={formData.email}
        onChange={(value) => handleInputChange("email", value)}
      />

      <Input
        type="password"
        label="Password"
        placeholder="Enter your password"
        icon={FaLock}
        validators={[validatePassword]}
        value={formData.password}
        onChange={(value) => handleInputChange("password", value)}
        className="mt-4"
      />

      <button
        type="submit"
        className="mt-6 w-full px-4 py-2 text-white bg-blue-500 rounded hover:bg-blue-600"
      >
        Submit
      </button>
    </form>
  );
};

export default FormPage;
