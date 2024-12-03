import React from 'react'
import CustomTabs from '@components/Tabs';
import AddNewTabs from '../../../shared/components/Tabs/AddNewTabs';

const items = [
    {
      key: '1',
      label: 'Tab 1',
      content: <div> hello 1st tab</div>
    },
    {
      key: '2',
      label: 'Tab 2',
      content: <div>2nd tabs</div>,
    },
    {
      key: '3',
      label: 'Tab 3',
      content: <div>Third tabs</div>,
      
    },
  ];
const itemsForDisableTabs = [
    {
      key: '1',
      label: 'Tab 1',
      content: <div>1st tabe page </div>,
    },
    {
      key: '2',
      label: 'Tab 2',
      content: <div>2nd tabs</div>,
      disabled: true,
    },
    {
      key: '3',
      label: 'Tab 3',
      content: <div>Third tabs</div>,
      
    },
    {
      key: '4',
      label: 'Tab 4',
      content: <div> hgfgk tabs</div>,
    },
   
  ];

  const initialItems = [
    {
      key: '1',
      label: 'Tab 1',
      content: <div>Content of Tab Pane 1</div>,
    },
    {
      key: '2',
      label: 'Tab 2',
      content: <div>Content of Tab Pane 2</div>,
    },
    // {
    //   key: '3',
    //   label: 'Tab 3',
    //   content: <div>Content of Tab Pane 3</div>,
    // },
  ];
 




const TabPage:React.FC = () => {


  return (
    <div>
      <h2>My Page with Tabs</h2>
      <CustomTabs items={items} />

      
      <h2>My Page with Tabs</h2>
      <CustomTabs items={itemsForDisableTabs} />
      <h2>My Page with Tabs</h2>
      <AddNewTabs initialItems={initialItems} />
    
    </div>
  )
}

export default TabPage;
