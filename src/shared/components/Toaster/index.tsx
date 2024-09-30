import React from 'react';
import { notification } from 'antd';  
import { SmileOutlined, CloseCircleOutlined, LoadingOutlined } from '@ant-design/icons';

type ToastType = 'success' | 'error' | 'info' | 'warning' | 'promise';
type ToastPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-right' | 'bottom-left' | 'bottom-center';

interface ToasterProps {
  type: ToastType;
  message: string;
  description?: string;
  position?: ToastPosition;
}

const Toaster: React.FC<ToasterProps> = ({ type, message, description, position = 'top-right' }) => {

  const getToastPosition = (position: ToastPosition) => {
    switch (position) {
      case 'top-left': return { top: 24, left: 24 };
      case 'top-center': return { top: 24, left: '50%', transform: 'translateX(-50%)' };
      case 'top-right': return { top: 24, right: 24 };
      case 'bottom-left': return { bottom: 24, left: 24 };
      case 'bottom-center': return { bottom: 24, left: '50%', transform: 'translateX(-50%)' };
      case 'bottom-right': return { bottom: 24, right: 24 };
    }
  };

  const showNotification = () => {
    const positionStyle = getToastPosition(position);
    notification.open({
      message,
      description,
      icon: getIcon(type),
      style: { ...positionStyle },
    });
  };

  const getIcon = (type: ToastType) => {
    switch (type) {
      case 'success': return <SmileOutlined  style={{ color: 'green'}}/>;
      case 'error': return <CloseCircleOutlined style={{ color: 'red' }} />;
      case 'promise': return <LoadingOutlined style={{ color: 'blue' }} />;
      default: return <SmileOutlined/>;
    }
  };

  return (
    <button onClick={showNotification} style={{ padding: '10px 20px', borderRadius: '10px', backgroundColor: '#1890ff', color: '#fff', border: 'none', cursor: 'pointer' }}>
      Click me 
    </button>
  );
};
export default Toaster;
