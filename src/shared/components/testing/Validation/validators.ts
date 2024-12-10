export const validateEmail = (value: string): string | null => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value) ? null : "Please enter a valid email.";
  };
  
  export const validatePassword = (value: string): string | null => {
    return value.length >= 6
      ? null
      : "Password must be at least 6 characters long.";
  };
  
  export const validateNumber = (value: string): string | null => {
    return /^\d+$/.test(value) ? null : "Only numeric values are allowed.";
  
  };

  export const validateText = (value: string): string | null => {
    return value.length <= 15 || value.length >= 3
      ? null
      : "Password must be at least 6 characters long.";
  };
  
