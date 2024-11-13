import { Radio } from "antd";
import styled from "styled-components";

 export const StyledRadioGroup = styled(Radio.Group)<{ disabled?: boolean }>`
  display: inline-block;
  padding: 10px;
  border: 2px solid #d9d9d9;
  border-radius: 8px;
  background-color: ${(props) => (props.disabled ? '#f5f5f5' : '#fff')};
  
  
  .ant-radio-wrapper {
    margin-right: 15px;
    font-size: 14px;
    font-weight: 500;
  }

  
  .ant-radio-checked .ant-radio-inner {
    border-color: #4caf50; 
  }

  .ant-radio-checked .ant-radio-inner::after {
    background-color: #4caf50; 
  }

  
  .ant-radio:hover .ant-radio-inner {
    border-color: #2196f3; 
  }

  
  .ant-radio-wrapper-disabled {
    color: #bfbfbf;
  }

  .ant-radio-disabled .ant-radio-inner {
    background-color: #f5f5f5;
    border-color: #d9d9d9;
  }


  .ant-radio-inner {
    width: 20px;
    height: 20px;
  }

  .ant-radio-inner::after {
    width: 12px;
    height: 12px;
  }
`;