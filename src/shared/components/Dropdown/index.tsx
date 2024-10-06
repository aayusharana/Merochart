import React, { useState } from 'react';
import { Select, Table, Input, Dropdown, Button } from 'antd';
import { DownOutlined } from '@ant-design/icons';
import { DropdownWrapper } from './index.styled';

interface Option {
  value: string;
  label: string;
  key: string;
}

interface DropdownWithTableProps {
  options: Option[];
  placeholder?: string;
  label?: string;
  dataSource: any[];
  columns: any[];
  onSelect: (value: string) => void;
}

const DropdownWithTable: React.FC<DropdownWithTableProps> = ({
  options,
  placeholder = 'Search...',
  label,
  dataSource,
  columns,
  onSelect,
}) => {
  const [searchValue, setSearchValue] = useState('');
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  // Filtered options based on search input
  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchValue.toLowerCase())
  );

  // Dropdown overlay content
  const dropdownContent = (
    <div style={{backgroundColor: 'gray'}}>
      <Input
        placeholder="Search options..."
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        style={{ marginBottom: '8px' }}
      />
      <Table 
        dataSource={filteredOptions}
        columns={columns}
        pagination={false}
        onRow={(record) => ({
          onClick: () => {
            onSelect(record.value);
            setIsDropdownVisible(false);
          },
        })}
        rowKey="key"
      />
    </div>
  );

  return (
    <DropdownWrapper>
      {label && <label>{label}</label>}
      <Dropdown
        overlay={dropdownContent}
        visible={isDropdownVisible}
        onVisibleChange={setIsDropdownVisible}
        trigger={['click']}
        
      >
        <Button onClick={() => setIsDropdownVisible(!isDropdownVisible)}>
          {placeholder} <DownOutlined />
        </Button>
      </Dropdown>
    </DropdownWrapper>
  );
};

export default DropdownWithTable;
