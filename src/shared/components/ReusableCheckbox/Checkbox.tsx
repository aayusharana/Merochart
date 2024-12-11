import React from 'react';
import CustomCheckbox from './CustomCheckbox';
import type { CheckboxChangeEvent } from 'antd/es/checkbox';

const Checkbox: React.FC = () => {
  const handleChange = (e: CheckboxChangeEvent) => {
    console.log(`checked = ${e.target.checked}`);
  };

  return (
    <div>
      <CustomCheckbox label="Accept Terms and Conditions" onChange={handleChange} />
      <CustomCheckbox label="Subscribe to Newsletter" onChange={handleChange} />
    </div>
  );
};

export default Checkbox;
