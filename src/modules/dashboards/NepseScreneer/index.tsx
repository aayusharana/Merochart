import Buttons from '@components/Button'
import AppCard from '@crema/components/AppCard'
import React, { useState } from 'react'
import { FaRegSave, FaSearch } from "react-icons/fa";
import { IoSaveOutline } from "react-icons/io5";
import Selects from "@components/SelectField";
import { RxReset } from "react-icons/rx";
import ScreneerAdvanced from './advancedScreneer';


const NepseScreneer = () => {
     const [selectedValue, setSelectedValue] = useState("");
      const handleSelectChange = (value: any) => {
        setSelectedValue(value);
      };
    const options = [
        { value: "option1", label: "Option 1" },
        { value: "option2", label: "Option 2" },
        { value: "option3", label: "Option 3" },
      ];

    return (
    <AppCard>
    <div className="flex flex-row items-center justify-between px-4 py-2">
    <h3 className="self-start flex items-center gap-2"><FaSearch /> Screener</h3>
      <div className="flex items-center space-x-8">
        <Buttons color="primary"label="Save Template"variant=""htmlType="submit"icon={<FaRegSave className="mr-2" />}
        />
        <Buttons color="primary"label="Load Template"variant=""htmlType="submit"icon={<IoSaveOutline className="mr-2" />}
        />
        <div className="w-48 ml-8">
          <Selects placeholder="All Sectors"onChange={handleSelectChange}options={options}
          />
        </div>
        <Buttons color="primary"label="Reset"variant="" htmlType="submit"icon={<RxReset className="mr-2" />}
        />
      </div>
    </div>
    {/* <div className=" flex font-bold bg-yellow-200 p-2 justify-center mt-12">Strategy Screener</div> */}

      <div className='mt-20 font-bold  '>Trend And Moving Averages</div>
   
      <ScreneerAdvanced/>
  </AppCard>
);
};


export default NepseScreneer
