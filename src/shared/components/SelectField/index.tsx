// import React, { useState } from 'react';
// import { Select, Modal, Input, Button } from 'antd';

// interface SelectFieldProps {
//   label: string;
//   placeholder: string;
//   value: string;
//   onChange: (value: string) => void;
//   options: { value: string; label: string }[];
//   showSearch?: boolean;
//   onAddNewOption?: (newOption: string) => void; // Callback for adding new options
// }

// const { Option } = Select;

// const Selects: React.FC<SelectFieldProps> = ({
//   label,
//   placeholder,
//   value,
//   onChange,
//   options,
//   onAddNewOption,
//   showSearch,
// }) => {
//   const [localOptions, setLocalOptions] = useState(options); // Local state for options
//   const [isModalVisible, setIsModalVisible] = useState(false);
//   const [newOption, setNewOption] = useState('');

//   const handleAddNewOption = () => {
//     if (newOption.trim()) {
//       const newOptionObj = {
//         value: newOption.toLowerCase().replace(/\s+/g, '_'),
//         label: newOption,
//       };
//       setLocalOptions((prevOptions) => [...prevOptions, newOptionObj]); // Update local state
//       onAddNewOption?.(newOption); // Update parent state if callback is provided
//       setNewOption('');
//       setIsModalVisible(false);
//     }
//   };

//   return (
//     <>
//       <Select
//         placeholder={placeholder}
//         value={value}
//         onChange={onChange}
//         showSearch={showSearch}
//         style={{ width: '100%' }}
//         filterOption={(input, option) =>
//           typeof option?.label === 'string' && option.label.toLowerCase().includes(input.toLowerCase())
//         }
//         dropdownRender={(menu) => (
//           <>
//             {menu}
//             <div
//               className="px-2 py-1 text-blue-500 cursor-pointer"
//               onClick={() => setIsModalVisible(true)}
//             >
//               + Add New
//             </div>
//           </>
//         )}
//       >
//         {localOptions.map((option) => (
//           <Option key={option.value} value={option.value} label={option.label}>
//             {option.label}
//           </Option>
//         ))}
//       </Select>

//       <Modal
//         title={`Add New Option to ${label}`}
//         open={isModalVisible}
//         onCancel={() => setIsModalVisible(false)}
//         footer={[
//           <Button key="cancel" onClick={() => setIsModalVisible(false)}>
//             Cancel
//           </Button>,
//           <Button key="add" type="primary" onClick={handleAddNewOption}>
//             Add
//           </Button>,
//         ]}
//       >
//         <Input
//           value={newOption}
//           onChange={(e) => setNewOption(e.target.value)}
//           placeholder="Enter new option"
//         />
//       </Modal>
//     </>
//   );
// };

// export default Selects;


import React, { useState } from 'react';
import { Select, Modal, Input, Button, Form } from 'antd';
import { validationRules } from '@components/ReusableInputs/ValidationRules';

interface SelectFieldProps {
  label: string;
  name?: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  showSearch?: boolean;
  onAddNewOption?: (newOption: string) => void; 
  required?: boolean;
  rules?: Array<any>;
}

const { Option } = Select;

const Selects: React.FC<SelectFieldProps> = ({
  label,
  name,
  placeholder,
  value,
  onChange,
  options,
  onAddNewOption,
  showSearch,
  required = false,
  rules = [],
  
}) => {
  const displayLabel = (
    <span className="text-black font-semibold">
      {label}
      {required && <span className="text-red-500">*</span>}
    </span>
  );
  const baseRules = required ? [validationRules.required(label)] : [];
  const [localOptions, setLocalOptions] = useState(options); // Local state for options
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newOption, setNewOption] = useState('');

  const handleAddNewOption = () => {
    if (newOption.trim()) {
      const newOptionObj = {
        value: newOption.toLowerCase().replace(/\s+/g, '_'),
        label: newOption,
      };
      setLocalOptions((prevOptions) => [...prevOptions, newOptionObj]); // Update local state
      onAddNewOption?.(newOption); // Update parent state if callback is provided
      setNewOption('');
      setIsModalVisible(false);
    }
  };

  return (
    <Form.Item
      label={displayLabel}
      name={name}
      rules={[...baseRules, ...rules]}
    >
      <Select
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        showSearch={showSearch}
         className="h-[36px] rounded-lg"
        style={{ width: '100%' }}
        filterOption={(input, option) =>
          typeof option?.label === 'string' && option.label.toLowerCase().includes(input.toLowerCase())
        }
        dropdownRender={(menu) => (
          <>
            {menu}
            {onAddNewOption && ( // Conditionally show Add New option if onAddNewOption is provided
              <div
                className="px-2 py-1 text-blue-500 cursor-pointer"
                onClick={() => setIsModalVisible(true)}
              >
                + Add New {label}
              </div>
            )}
          </>
        )}
      >
        {localOptions.map((option) => (
          <Option key={option.value} value={option.value} label={option.label}>
            {option.label}
          </Option>
        ))}
      </Select>

      <Modal
        title={`Add New Option to ${label}`}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={[
          <Button key="cancel" onClick={() => setIsModalVisible(false)}>
            Cancel
          </Button>,
          <Button key="add" type="primary" onClick={handleAddNewOption}>
            Add
          </Button>,
        ]}
      >
        <Input
          value={newOption}
          onChange={(e) => setNewOption(e.target.value)}
          placeholder="Enter new option"
        />
      </Modal>
      </Form.Item>
  );
};

export default Selects;
