import React, {useEffect, useState} from 'react';
import {StyledAppSelect, StyledOption} from './index.styled';

type AppSelectProps = {
  menus: any[];
  onChange: (e: any) => void;
  defaultValue?: any;
  value?: any; 
  selectionKey?: string;
};

const AppSelect: React.FC<AppSelectProps> = ({
  menus = [],
  onChange,
  value,
  defaultValue = '',
  // selectionKey = '',
}) => {
  const [selectionType, setSelectionType] = useState(defaultValue);
  console.log({menus})

  useEffect(() => {
    if (value !== undefined) {
      setSelectionType(value);
    }
  }, [value]);

  const handleSelectionType = (value: any) => {
    setSelectionType(value);
    onChange(value);
    console.log({value})
  };

  return (
    <StyledAppSelect
      defaultValue={defaultValue}
      value={selectionType}
      onChange={handleSelectionType}
    >
      {menus.map((menu, index) => (
        <StyledOption
          key={index}
          value={menu}
        >
          {menu}
        </StyledOption>
      ))}
    </StyledAppSelect>
  );
};

export default AppSelect;
