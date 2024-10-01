
import React, { useState } from 'react';
import { Tabs as AntTabs, Button } from 'antd';
import type { TabsProps } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import CustomModal from '../Modal'; // Import reusable Modal component
import { StyledTabs } from './index.styled';

type TabItem = {
  key: string;
  label: string;
  content: React.ReactNode;
};

interface CustomTabsProps {
  initialItems: TabItem[];
  defaultActiveKey?: string;
}

const AddNewTabs: React.FC<CustomTabsProps> = ({ initialItems, defaultActiveKey = '1' }) => {
  const [items, setItems] = useState<TabItem[]>(initialItems);
  const [activeKey, setActiveKey] = useState(defaultActiveKey);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const onChange = (key: string) => {
    setActiveKey(key);
  };

  const addTab = (newTabName: string) => {
    const newKey = `${items.length + 1}`;
    const newTab = {
      key: newKey,
      label: newTabName,
      content: `Content of ${newTabName}`,
    };
    setItems([...items, newTab]);
    setActiveKey(newKey);
    setIsModalVisible(false); // Close modal after adding
  };

  const openModal = () => {
    setIsModalVisible(true);
  };

  const closeModal = () => {
    setIsModalVisible(false);
  };

  const tabs: TabsProps['items'] = items.map(({ key, label, content }) => ({
    key,
    label,
    children: content,
  }));

  // Add the "New Tab" button at the end
  tabs.push({
    key: 'newTab',
    label: (
      <Button icon={<PlusOutlined />} onClick={openModal}>
        Add New Tab
      </Button>
    ),
    children: null,
  });

  return (
    <>
      <StyledTabs activeKey={activeKey} onChange={onChange} items={tabs} />
      <CustomModal isVisible={isModalVisible} onClose={closeModal} onSubmit={addTab} />
    </>
  );
};

export default AddNewTabs;

