import styled from 'styled-components';
import { Input as AntInput } from 'antd';

export const StyledInputContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 0.5rem;
  width: 100%;
`;

export const StyledLabel = styled.label`
  font-size: 1.175rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
  color: ${({ theme }) => theme.palette?.text?.primary || '#374151'};
`;

export const StyledAntInput = styled(AntInput)`
  && {
    padding: 0.35rem 1rem;
    border: 1px solid ${({ theme }) => theme.palette?.borderColor || '#D1D5DB'};
    border-radius: 0.375rem;
    font-size: 1rem;
    transition: all 0.3s ease-in-out;

    &:hover {
      border-color: ${({ theme }) => theme.palette?.borderHover || '#A7AFB7'};
    }

    &:focus {
      border-color: ${({ theme }) => theme.palette?.primary?.main || '#3B82F6'};
      box-shadow: 0 0 0 2px ${({ theme }) => theme.palette?.primary?.light || '#BFDBFE'};
    }

    &::placeholder {
      color: ${({ theme }) => theme.palette?.text?.secondary || '#9CA3AF'};
    }
  }

  &.ant-input-disabled {
    background-color: ${({ theme }) => theme.palette?.background?.disabled || '#F3F4F6'};
    border-color: ${({ theme }) => theme.palette?.borderDisabled || '#D1D5DB'};
    color: ${({ theme }) => theme.palette?.text?.disabled || '#9CA3AF'};
  }
`;
