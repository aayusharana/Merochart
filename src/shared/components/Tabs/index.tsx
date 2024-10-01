import React from "react";
import type { TabsProps } from "antd";
import { StyledTabs } from "./index.styled";

type TabItem = {
    key : string ; 
    label:string ;
    content : React.ReactNode ;
}

interface CustomerTabProps {
    items :TabItem[] ;
    defaultActiveKey?:string ;
    onChange?:(key: string) => void ;

}

 const CustomTabs: React.FC<CustomerTabProps> = ({items, defaultActiveKey = '1' , onChange} ) => {
    const tabs: TabsProps['items'] = items.map(({key, label, content}) => ({
 key , 
 label , 
 children: content
    })); 

    console.log(tabs)
    return (
        <StyledTabs defaultActiveKey={defaultActiveKey} items={tabs} onChange={onChange}/>
    )
 }
 export default CustomTabs ;
