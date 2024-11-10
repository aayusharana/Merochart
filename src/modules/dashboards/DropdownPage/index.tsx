import React, { useState } from 'react';
import DropdownWithTable from '../../../shared/components/Dropdown';

const DropdownPage: React.FC = () => {
  const dataSource = [
    { id: '1', items: 'Apple', price: '$1', key: '1', value: '1', label: 'Apple' },
    { id: '2', items: 'Banana', price: '$0.5', key: '2', value: '2', label: 'Banana' },
    { id: '3', items: 'Cherry', price: '$2', key: '3', value: '3', label: 'Cherry' },
  ];

  const columns = [
    {
      title: 'Id',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Items',
      dataIndex: 'items',
      key: 'items',
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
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
        options={dataSource}
        placeholder="Choose an option"
        label="Select Fruit"
        dataSource={dataSource}
        columns={columns}
        onSelect={handleSelect}
        // placement="bottomLeft"
      />
    </div>
  );
};

export default DropdownPage;
