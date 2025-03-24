import React from 'react';
import { Spin } from 'antd';
import './spinner.css';

const Spinner: React.FC = () => (
  <Spin className="custom-spin" />
);

export default Spinner;
