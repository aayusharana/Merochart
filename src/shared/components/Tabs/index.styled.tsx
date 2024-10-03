import styled from 'styled-components';
import { Tabs as AntTabs } from 'antd';

export const StyledTabs = styled(AntTabs)`
  .ant-tabs-nav {
    margin-bottom: 16px;
    .ant-tabs-tab {
      color: #1890ff; 
    }
    .ant-tabs-tab-active {
      color: #52c41a; 
    }
    .ant-tabs-ink-bar {
      background-color: #52c41a; 
    }
  }
  .ant-tabs-content {
    padding: 16px;
    background-color: #f5f5f5; 
  }
`;

export const StyledAddTabWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px;
`;
