import React, { useState } from 'react';
import Input from '../../../shared/components/Input';

const InputField: React.FC = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    number: '',
  });

  const [errors, setErrors] = useState({
    username: '',
    email: '',
    password: '',
    number: '',
  });

  const [submittedData, setSubmittedData] = useState<{ [key: string]: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    const newErrors = { username: '', email: '', password: '', number: '' };
    let isValid = true;

    if (!formData.username) {
      newErrors.username = 'Username is required';
      isValid = false;
    }
    if (!formData.email) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
      isValid = false;
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
      isValid = false;
    }else{
      const strongPasswordregex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
      if (!strongPasswordregex.test(formData.password)){
        newErrors.password = 'Password must contain at least 8 characters, including uppercase, lowercase, a number, and a special character';
        isValid = false;
      }
    }
    if (!formData.number) {
      newErrors.number = 'Number is required';
      isValid = false;
    } else if (!/^\d+$/.test(formData.number)) {
      newErrors.number = 'Number must be numeric';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmittedData(formData);
      console.log('Submitted Data:', formData); 
    } else {
      setSubmittedData(null);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <Input
          label="Username"
          type="text"
          name="username" 
          value={formData.username}
          onChange={handleChange}
          error={errors.username}
        />
        <Input
          label="Email"
          type="email"
          name="email" 
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
        />
        <Input
          label="Password"
          type="password"
          name="password" 
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
        />
        <Input
          label="Number"
          type="text"
          name="number" 
          value={formData.number}
          onChange={handleChange}
          error={errors.number}
        />
        <button type="submit" style={{ display: 'block', margin: 'auto' }}>Submit</button>


      </form>

      {submittedData && (
        <div>
          <h2>Submitted Data</h2>
          <p>Username: {submittedData.username}</p>
          <p>Email: {submittedData.email}</p>
          <p>Password: {submittedData.password}</p>
          <p>Number: {submittedData.number}</p>
        </div>
      )}
    </div>
  );
};

export default InputField;

