import styled from 'styled-components';
import { Tabs as AntTabs } from 'antd';

export const StyledTabs = styled(AntTabs)`
  .ant-tabs-nav {
    margin-bottom: 4px;
    .ant-tabs-tab {
      color: #09e818;
    }
    .ant-tabs-tab-active {
      color: #52c41a; 
    }
    .ant-tabs-ink-bar {
      background-color: #52c41a; 
    }
  }
  .ant-tabs-content {
    padding: 2px;
    background-color: #FFFFFF; 
  }
`;

export const StyledAddTabWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 4px;
`;
