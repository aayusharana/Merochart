import styled from "styled-components";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";

export const StyledCustomerHeader = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 100%;
  justify-content: space-between;
`;
export const StyledCustomerInputView = styled.div`
  max-width: 120px;

  @media screen and (min-width: ${({ theme }) => theme.breakpoints.sm}px) {
    max-width: 150px;
  }
`;
export const StyledCustomerHeaderRight = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-left: 10px;

  [dir="rtl"] & {
    padding-left: 0;
    padding-right: 10px;
  }
`;
export const StyledCustomerHeaderPagination = styled(AppsPagination)`
  display: none;
  padding-left: 12px;
  padding-right: 2px;

  @media screen and (min-width: ${({ theme }) => theme.breakpoints.md}px) {
    display: block;
  }

  [dir="rtl"] & {
    padding-left: 2px;
    padding-right: 12px;
  }
`;
export const StyledCustomerFooterPagination = styled(AppsPagination)`
  display: block;
  padding: 10px;

  @media screen and (min-width: ${({ theme }) => theme.breakpoints.md}px) {
    display: none;
  }
`;
export const StyledTable = styled(AppTableContainer)`
  & .ant-table table {
    table-layout: auto !important;
  }
  & .ant-table-thead > tr > th {
    font-size: 13px;
    padding: 8px;
    background-color: ${({ theme }) => theme.token?.colorPrimary || '#8db5ecff'};
    color: white;
  & .ant-table-thead > tr > th {
    font-size: 13px;
    padding: 8px;
    &:first-child {
      padding-left: 20px;
      [dir='rtl'] & {
        padding-left: 8px;
        padding-right: 20px;
      }
    }
    &:last-child {
      padding-right: 12px;
      padding-left: 12px;
    }

    &.customer-table-actions {
      text-align: center;
     
    }
  }

  & .ant-table-tbody > tr > td {
    font-size: 13px;
    padding: 12px 8px;

    &:first-child {
      padding-left: 20px;

      [dir='rtl'] & {
        padding-left: 8px;
        padding-right: 20px;
      }
    }

    &:last-child {
      padding-right: 12px;
      padding-left: 12px;
    }

    &.customer-table-actions {
      text-align: center;
     
    }
  }

  & .badge {
    padding: 3px 8px;
    color: white;
    width: 45px;
    margin-right: 8px;
    display: flex;
    align-items: center;
    height: 18px;
    border-radius: 10px;

    [dir='rtl'] & {
      margin-right: 0;
      margin-left: 8px;
    }
  }
`;