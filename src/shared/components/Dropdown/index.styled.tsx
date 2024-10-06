import styled from 'styled-components';

export const DropdownWrapper = styled.div`
  width: 10%;
  margin: 16px 0;
  background-color: white;

  label {
    display: block;
    margin-bottom: 8px;
    font-size: 16px;
    font-weight: 500;
  }

  .ant-btn {
    display: flex;
    align-items: bottom;
    justify-content: space-between;
    width: 100%;
  }

  .ant-input {
    margin-bottom: 8px;
    background-color: gray;
  }
`;
