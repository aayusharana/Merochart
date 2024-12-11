import styled from "styled-components";

export const InputWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
`;

export const Label = styled.label`
  margin-bottom: 5px;
  font-size: 0.875rem;
  font-weight: 500;
  color: #4b5563; 
`;

export const InputContainer = styled.div<{ hasError: boolean }>`
  display: flex;
  align-items: center;
  padding: 10px 15px;
  border: 1px solid ${(props) => (props.hasError ? "#f87171" : "#d1d5db")}; 
  border-radius: 8px;
  transition: all 0.5s ease;
  box-shadow: 2px 8px 2px rgba(0.1, 0, 0, 0.1);
  background-color: transparent;

  &:focus-within {
    border-color: ${(props) => (props.hasError ? "#f87171" : "#1fc4f2")};
    box-shadow: ${(props) =>
      props.hasError
        ? "0 0 10px rgba(248, 113, 113, 0.5)"
        : "0 0 10px rgba(24, 195, 240, 0.5)"};
  }
`;

export const StyledInput = styled.input`
  width: 100%;
  outline: none;
  font-size: 0.875rem;
  color: #374151; 
  background-color: transparent;
  border: none;
`;

export const ErrorMessage = styled.span`
  margin-top: 5px;
  font-size: 0.75rem;
  color: #f87171; 
`;
