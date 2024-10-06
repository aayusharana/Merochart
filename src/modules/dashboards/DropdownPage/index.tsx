import React, { useState } from 'react';
import DropdownWithTable from '../../../shared/components/Dropdown';

const DropdownPage: React.FC = () => {
 const options = [
    { value: 'apple', label: 'Apple', key: '1' },
    { value: 'banana', label: 'Banana', key: '2' },
    { value: 'cherry', label: 'Cherry', key: '3' },
  ];

  const columns = [
    {
      title: 'Label',
      dataIndex: 'label',
      key: 'label',
    },
  ];

  const [selectedValue, setSelectedValue] = useState('');

  const handleSelect = (value: string) => {
    console.log('Selected:', value);
    setSelectedValue(value);
  };

  return (
    <div>
      <h1>Searchable Input with Dropdown in Table Format</h1>
      <p>Selected: {selectedValue}</p>
      <DropdownWithTable
        options={options}
        placeholder="Choose an option"
        label="Select Fruit"
        dataSource={options}
        columns={columns}
        onSelect={handleSelect}
      />
    </div>
  );
};


export default DropdownPage;
