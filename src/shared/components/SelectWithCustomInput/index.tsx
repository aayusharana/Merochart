// import React, { useState } from "react";
// import { Select, Input, Form } from "antd";

// interface SelectWithCustomInputProps {
//   value: string;
//   onChange: (value: string) => void;
//   options: string[];
//   placeholder: string;
//   isCustomInput: boolean;
//   name: string;
// }

// const SelectWithCustomInput: React.FC<SelectWithCustomInputProps> = ({
//   value,
//   onChange,
//   options,
//   placeholder,
//   isCustomInput,
//   name,
// }) => {

//   const handleSearch = (input: string) => {
//     if (!options.includes(input) && input.trim() !== "") {
//       // Allow for adding custom value if it's not found in the options list
//       onChange(input); // Set the input value as custom
//     }
//   };

//   return (
//     <Form.Item name={name} label={name} rules={[{ required: true, message: `Please select or input a ${name}!` }]}>
//       {!isCustomInput ? (
//         <Select
//           value={value}
//           onChange={onChange}
//           placeholder={placeholder}
//           allowClear={false} // Prevents auto-clear on input
//           onSearch={handleSearch} // Handles custom input
//           >
//           {options.map((option, index) => (
//             <Select.Option 
//             key={index} 
//             value={option}
//             >
//               {option}
//             </Select.Option>
//           ))}
//           <Select.Option value="">Enter Custom Name</Select.Option>
//         </Select>
//       ) : (
//         <Input
//           name={name}
//           type="text"
//           placeholder={`Enter ${name}`}
//           onChange={(e) => onChange(e.target.value)}
//           value={value}
//         />
//       )}
//     </Form.Item>
//   );
// };

// export default SelectWithCustomInput



import React, { useState } from "react";
import { Select, Input, Form } from "antd";

interface SelectWithCustomInputProps {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
  name: string;
  rules: any; // You can specify the rule type if needed
}

const SelectWithCustomInput: React.FC<SelectWithCustomInputProps> = ({
  value,
  onChange,
  options,
  placeholder,
  name,
  rules,
}) => {
  const [isCustomInput, setIsCustomInput] = useState(false);

  // Handles input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (!name) return;
    onChange(value);
  };

  // Handles select changes
  const handleSelectChange = (value: string) => {
    if (value === "") {
      setIsCustomInput(true);
      onChange(""); // Reset value when switching to custom input
    } else {
      setIsCustomInput(false);
      onChange(value); // Update with selected value
    }
  };

  return (
    <Form.Item name={name} label={name} rules={rules}>
      {!isCustomInput ? (
        <Select
          value={value}
          onChange={handleSelectChange}
          placeholder={placeholder}
        >
          {options.map((option, index) => (
            <Select.Option key={index} value={option}>
              {option}
            </Select.Option>
          ))}
          <Select.Option value="">Enter Custom Name</Select.Option>
        </Select>
      ) : (
        <Input
          name={name}
          placeholder={`Enter ${name}`}
          onChange={handleInputChange}
          value={value}
        />
      )}
    </Form.Item>
  );
};

export default SelectWithCustomInput;
