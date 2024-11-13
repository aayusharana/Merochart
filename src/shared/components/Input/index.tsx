import React,{ useState } from 'react';
import { FiEye, FiEyeOff, FiUser, FiMail, FiHash } from 'react-icons/fi';
import { InputWrapper, Label, StyledInput, ErrorText, IconWrapper } from './index.styled';

interface InputProps {
  label: string;
  type: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error: string;

}
const Index: React.FC<InputProps> = ({ label, type, name, value, onChange, error }) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  const getIcon = () => {
    switch (name) {
      case 'username':
        return <FiUser />;
      case 'email':
        return <FiMail />;
      case 'number':
        return <FiHash />;
      default:
        return null;
    }
  };

  return (
   <InputWrapper>
    <Label htmlFor={name}>{label}</Label>
      <div style={{ position: 'relative' }}>
        
       <IconWrapper  position="left">{getIcon()}</IconWrapper>
      
        <StyledInput
          type={type === 'password' ? (showPassword ? 'text' : 'password') : type}
          value={value}
          name={name}
          onChange={onChange}
          placeholder={label}
          style={{ paddingLeft: '30px' }} 
        />
        {type === 'password' && (
          <IconWrapper onClick={togglePasswordVisibility} style={{ cursor: 'pointer', right: '10px' }}>
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </IconWrapper>
        )}
      </div>
      {error && <ErrorText>{error}</ErrorText>}
   </InputWrapper>
  );
};

export default Index;
