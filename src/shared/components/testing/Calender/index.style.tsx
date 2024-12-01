import styled from "styled-components";

export const CalendarContainer = styled.div`
  display: flex;
  
  gap: 20px;
  padding: 30px;
  background: linear-gradient(145deg, #e0e0e0, #ffffff);
  border-radius: 15px;
  box-shadow: 6px 6px 12px rgba(0, 0, 0, 0.2), -6px -6px 12px rgba(255, 255, 255, 0.5);
  max-width: 500px;
  margin: 0 auto;
`;

export const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const InputLabel = styled.label`
  font-size: 18px;
  font-weight: bold;
  color: #333;
align-items: center;
justify-content: center;
`;

export const DateInput = styled.input`
  padding: 10px 15px;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
  transition: all 0.3s ease;
  box-shadow: 2px 2px 6px rgba(0, 0, 0, 0.1);

  &:focus {
    outline: none;
    border-color: #24c3f0;
    box-shadow: 0 0 10px rgba(24, 195, 240, 0.5);
  }
`;

export const Title = styled.h1`
  text-align: center;
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 20px;
  color: #1e1e1e;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
`;
