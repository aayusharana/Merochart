import React, { useState } from 'react';
import { Modal, Input } from 'antd';
import { StyledAppSelect, StyledOption } from './index.styled';
import JayModal from 'shared/components/Modal/JayModel';

type AddNewSelectProps = {
  menus: any[];
  onChange: (value: any) => void;
  defaultValue?: any;
  selectionKey?: string;
  fieldName: string;
};

const AddNewSelect: React.FC<AddNewSelectProps> = ({
  menus = [],
  onChange,
  defaultValue = '',
  selectionKey = '',
  fieldName,
}) => {
  const [selectionType, setSelectionType] = useState(defaultValue);
  const [menuOptions, setMenuOptions] = useState(menus);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newMenuValue, setNewMenuValue] = useState('');

  const handleSelectionChange = (value: any) => {
    if (value === `add-${fieldName.toLowerCase()}`) {
      setIsModalVisible(true);
    } else {
      setSelectionType(value);
      onChange(value);
    }
  };

  const handleAddNewMenu = () => {
    if (newMenuValue.trim()) {
      const updatedMenus = [...menuOptions, newMenuValue];
      setMenuOptions(updatedMenus);
      setSelectionType(newMenuValue);
      onChange(newMenuValue);
      setNewMenuValue('');
      setIsModalVisible(false);
    }
  };

  return (
    <>
      <StyledAppSelect
        defaultValue={defaultValue}
        value={selectionType}
        onChange={handleSelectionChange}
      >
        {menuOptions.map((menu, index) => (
          <StyledOption
            key={index}
            value={selectionKey ? menu[selectionKey] : menu}
          >
            {selectionKey ? menu[selectionKey] : menu}
          </StyledOption>
        ))}
        <StyledOption value={`add-${fieldName.toLowerCase()}`}>
          <div className=" text-slate-950 text-sm font-semibold">
            Add {fieldName}
          </div>
        </StyledOption>
      </StyledAppSelect>

      <Modal
        open={isModalVisible}
        title={`Add New ${fieldName}`}
        visible={isModalVisible}
        onOk={handleAddNewMenu}
        onCancel={() => setIsModalVisible(false)}
        okText="Save"
        cancelText="Cancel"
      >
        <Input
          placeholder={`Enter ${fieldName}`}
          value={newMenuValue}
          onChange={(e) => setNewMenuValue(e.target.value)}
        />
      </Modal>
    </>
  );
};

export default AddNewSelect;
