import styled from 'styled-components';

export const DropdownWrapper = styled.div`
  width: 100%; /* Increased width for better readability */
  max-width: 400px;
  margin: 16px 0;
  background-color: white;

  label {
    display: block;
    margin-bottom: 8px;
    font-size: 16px;
    font-weight: 500;
    color: #333;
  }

  .ant-btn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    background-color: #f0f0f0;
    border: none;
    padding: 10px 15px;
    border-radius: 5px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    font-weight: 600;
    color: #333;
    cursor: pointer;

    &:hover {
      background-color: #e6e6e6;
    }
  }

  .ant-input {
    margin-bottom: 8px;
    background-color: #fff;
    border: 1px solid #ccc;
    padding: 10px;
    border-radius: 4px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  }

  .ant-table-wrapper {
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    max-height: 300px;
    overflow-y: auto;

    .ant-table-thead > tr > th {
      background-color: #f5f5f5;
      font-weight: 600;
      color: #333;
      padding: 12px;
    }

    .ant-table-tbody > tr > td {
      padding: 12px;
      font-size: 14px;
    }

    .ant-table-tbody > tr:hover {
      background-color: #f0f0f0;
    }
  }
`;
