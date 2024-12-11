import React from 'react';
import { notification } from 'antd';
import { SmileOutlined, CloseCircleOutlined, LoadingOutlined } from '@ant-design/icons';

type ToastType = 'success' | 'error' | 'info' | 'warning' | 'promise';
type ToastPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-right' | 'bottom-left' | 'bottom-center';

interface ToasterProps {
  text: string;
  type: ToastType;
  message: string;
  description?: string;
  position?: ToastPosition;
}

const Toaster: React.FC<ToasterProps> = ({ text, type, message, description, position = 'top-right' }) => {
  const getToastPosition = (position: ToastPosition) => {
    switch (position) {
      case 'top-left': return { placement: 'topLeft' };
      case 'top-center': return { placement: 'top' }; 
      case 'top-right': return { placement: 'topRight' };
      case 'bottom-left': return { placement: 'bottomLeft' };
      case 'bottom-center': return { placement: 'bottom' } ; 
      case 'bottom-right': return { placement: 'bottomRight' };
      default: return { placement: 'topRight' };
    }
  };

  const showNotification = () => {
    const { placement } = getToastPosition(position);
    notification.open({
      message,
      description,
      icon: getIcon(type),
      placement,
    });
  };

  const getIcon = (type: ToastType) => {
    switch (type) {
      case 'success': return <SmileOutlined style={{ color: 'green' }} />;
      case 'error': return <CloseCircleOutlined style={{ color: 'red' }} />;
      case 'promise': return <LoadingOutlined style={{ color: 'blue' }} />;
      default: return <SmileOutlined />;
    }
  };

  const getButtonStyles = (type: ToastType) => {
    let backgroundColor;
    switch (type) {
      case 'success': backgroundColor = '#52c41a'; break; 
      case 'promise': backgroundColor = '#1890ff'; break; 

      case 'error': backgroundColor = '#f5222d'; break; 
      case 'warning': backgroundColor = '#faad14'; break; 

      case 'info': backgroundColor = '#EB654B'; break; 
      default: backgroundColor = '#1890ff'; 
    }
    return {
      padding: '10px 20px',
      borderRadius: '10px',
      backgroundColor,
      color: '#fff',
      border: 'none',
      cursor: 'pointer',
      fontWeight: 'bold',
    };
  };

  return (
    <button onClick={showNotification} style={getButtonStyles(type)}>
      {text} 
    </button>
  );
};

export default Toaster;
