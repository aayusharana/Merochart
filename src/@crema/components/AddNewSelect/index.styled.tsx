import { Select } from 'antd';
import styled from 'styled-components';

const { Option } = Select;

export const StyledAppSelect = styled(Select)`
  margin-left: 8px;
  cursor: pointer;
  min-width: 120px;
 

  [dir='rtl'] & {
    margin-left: 0;
    margin-right: 8px;
  }

  
  

  &.ant-select:not(.ant-select-customize-input) .ant-select-selector {
    height: 40px;
    border-radius: 8px;
  
  }

  &.ant-select-single:not(.ant-select-customize-input)
    .ant-select-selector
    .ant-select-selection-search-input {
    height: 38px;
  }

  &.ant-select-single .ant-select-selector .ant-select-selection-item,
  .ant-select-single .ant-select-selector .ant-select-selection-placeholder {
    line-height: 38px;
  }
`;

export const StyledOption = styled(Option)`
  cursor: pointer;
  padding: 10px;
  &:hover {
    background-color: #1ac6e8;
    border-radius: 8px;
    transition: all 0.3s ease;
    box-shadow: 2px 2px 6px rgba(0, 0, 0, 0.9);
  }
`;
