import React from 'react';
import { Modal, Input, Button } from 'antd';
import { StyledModalFooter } from './index.styled';

interface CustomModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSubmit: (tabName: string) => void;
}


const CustomModal: React.FC<CustomModalProps> = ({ isVisible, onClose, onSubmit }) => {
  const [tabName, setTabName] = React.useState('');

  const handleOk = () => {
    if (tabName.trim()) {
      onSubmit(tabName);
      setTabName('');
    }
  };

  const handleCancel = () => {
    onClose();
    setTabName('');
  };
  
  return (
    <Modal
      title="Add New Tab"
      visible={isVisible}
      onCancel={handleCancel}
      footer={null}
    >
      <Input
        placeholder="Enter Tab Name"
        value={tabName}
        onChange={(e) => setTabName(e.target.value)}
        onPressEnter={handleOk}
      />
      <StyledModalFooter>
        <Button onClick={handleCancel}>Cancel</Button>
        <Button type="primary" onClick={handleOk}>
          Add Tab anil
        </Button>
      </StyledModalFooter>
    </Modal>
  );
};
export default CustomModal;

