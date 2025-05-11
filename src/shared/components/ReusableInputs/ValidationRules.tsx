export const validationRules = {
    // Required field validation
    required: (fieldName: string) => ({
      required: true,
      message: `Please enter ${fieldName.toLowerCase()}!`
    }),
    // Minimum value validation
    min: (minValue: number) => ({
      type: "number",
      min: minValue,
      message: `Must be greater than or equal to ${minValue}!`,
    }),
    // Maximum length validation
    maxLength: (maxLength: number) => ({
      max: maxLength,
      message: `Must be no more than ${maxLength} characters!`,
    }),
    // Pattern validation
    pattern: (pattern: RegExp, message: string) => ({
      pattern,
      message,
    }),
    // Phone number validation (exactly 10 digits)
    phoneNumber: {
      pattern: /^\d{10}$/,
      message: "Phone number must be exactly 10 digits!",
    },
    // Email validation
    email: {
      pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    message: "Must be a valid email address!"
    },
    // Password validation (at least 8 characters, one uppercase, one lowercase, one digit, and one special character)
    password: {
      pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      message:
        "Password must be at least 8 characters long, include one uppercase letter, one lowercase letter, one number, and one special character!",
    },
    password1: {
      pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      message:
        "Password must be at least 8 characters long, include one uppercase letter, one lowercase letter, one number, and one special character!",
    },
    // Username validation (only alphanumeric characters, 4-16 characters long)
    username: {
      pattern: /^[a-zA-Z0-9]{4,16}$/,
      message: "Username must be 4-16 characters long and contain only letters and numbers!",
    },
    
  };
  export const Rules = {
    stock: [{ required: true, message: 'Please select a stock' }],
    quantity: [{ required: true, message: 'Please enter quantity' }],
    price: [{ required: true, message: 'Please enter rate' }],
    // ... other rules
  };