import React, { useState } from 'react';
import { Select } from 'antd';
const options = [

    { value: 'United States', label: 'United States' },
    { value: 'Canada', label: 'Canada' },
    { value: 'France', label: 'France' },
    { value: 'Germany', label: 'Germany' }
    
];
const Selector: React.FC = () => {
    const [Changevalue, setChangeValue] = useState('')
    const onChange = (value: string) => {
        console.log(`selected ${value}`);
        setChangeValue(value)
    };
    const onSearch = (value: string) => {
        console.log('search:', value);
    };
    return <>
        <Select
            showSearch
            placeholder="Select a Country"
            optionFilterProp="label"
            style={{ width: '30%', color: 'black', border: 'black'}}
            onChange={onChange}
            onSearch={onSearch}
            options={options}
        />
        {/* <h1>Your country name is: {Changevalue}</h1> */}
    </>
}
export default Selector;