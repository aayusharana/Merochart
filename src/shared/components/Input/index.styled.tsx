import styled from 'styled-components';

export const InputWrapper = styled.div`
  margin-bottom: 15px;
  border-radius: 5px;
  max-width: 500px;
  margin: 0 auto;
  padding: 10px;
  border-radius: 5px;
  
`;
export const Label = styled.label`
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
`;

export const StyledInput = styled.input`
  width: 100%;
  padding: 6px; 10px;
  margin-top: 5px;
  border: 1px solid #ccc;
  border-radius: 3px;
   padding-left: 30px;
`;

export const ErrorText = styled.p`
  color: red;
  font-size: 12px;
  margin-top: 5px;
`;
export const IconWrapper = styled.div<{ hasError?: boolean; position?: 'left' | 'right' }>`
  position: absolute;
  top: 18px;
  transform: translateY(-50%);
  
  ${({ position }) => 
    position === 'left' ? `
    left: 10px;
  ` : `
    right: 10px;
    cursor: pointer; 
  `}
  color: ${({ hasError }) => (hasError ? 'red' : '#ccc')};
  display: flex;
  align-items: center;
  `;