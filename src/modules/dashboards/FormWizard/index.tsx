import React, { useState } from "react";

import Wizardform from "../../../shared/components/FormWizard";
import { StepOne, StepThree, StepTwo } from "../../../shared/components/FormWizard/Steps";

const FormWizard: React.FC = () => {
  const [formData, setFormData] = useState({
    step1: "",
    step2: "",
    step3: ''
  });
  // const [isOpen, setIsOpen] = useState(false);

  const handleStepChange = (value: string, name: string )=> {
    // const {name, value} = e.target
    setFormData(({ ...formData, [name]: value }));
    console.log(formData)
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    // setIsOpen(true);
    console.log("Form Submitted:", formData);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <Wizardform>
          <StepOne
            label="First Name"
            value={formData.step1}
            name="step1"
            onChange={handleStepChange}
          />
          <StepTwo
            label="Last Name"
            name="step2"
            value={formData.step2}
            onChange={handleStepChange}
          />
           <StepThree
            label="phone"
            name="step3"
            value={formData.step3}
            onChange={handleStepChange}
          />
        </Wizardform>
      </form>
      {/* {isOpen && (
        <div>
          <h1>{formData.step1}</h1>
          <h1>{formData.step2}</h1>
          <h1>{formData.step3}</h1>
        </div>
      )} */}
    </>
  );
};

export default FormWizard;

