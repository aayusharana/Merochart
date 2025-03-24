import React from 'react';
import { Spin } from 'antd';
import './Spinner.css'; 

const Spinner: React.FC = () => (
  <Spin className="custom-spin" />
);

export default Spinner;
