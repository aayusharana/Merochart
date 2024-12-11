import Buttons from '../../../../shared/components/Button';
import { useState } from 'react';
import Heading from '../../../../shared/components/Heading';
import Investor from '../Investor';
import Selects from '../../../../shared/components/SelectField';

const InvestmentSectorCard = () => {
    const [data, setData] = useState<{ currentInvestmentSectors: string }>({
        currentInvestmentSectors: '',
    });

    const [currentInvestmentSectors, setCurrentInvestmentSectors] = useState([
        { label: 'Hedge Funds', value: 'Hedge Funds' },
        { label: 'Crowdfunding Investments', value: 'Crowdfunding Investments' },
        { label: 'Private Equity', value: 'Private Equity' },
        { label: 'Venture Capital', value: 'Venture Capital' },
        { label: 'Real Estate Investments', value: 'Real Estate Investments' },
    ]);

    const [submittedData, setSubmittedData] = useState<string[]>([]);

    // Handle select change for Ant Design Select
    const handleSelectChange: (value: string) => void = (value) => {
        setData({ currentInvestmentSectors: value });
    };

    // Handle form submission
    const handleSubmit = () => {
        if (data.currentInvestmentSectors) {
            setSubmittedData((prev) => [...prev, data.currentInvestmentSectors]);
            setData({ currentInvestmentSectors: '' }); // Clear the select input
        }
        console.log("data:",submittedData)
    };

    return (
        <div>
            <Heading title="Investment Sector">
                <div className="flex flex-col space-y-2">
                    <h4 className=" font-bold text-[16px]">Current Investment Sector</h4>
                    {/* Use Ant Design Select instead of native select */}
                    <Selects
                        label="Current Investment Sectors"
                        placeholder="Select Current Investment Sectors"
                        value={data.currentInvestmentSectors}
                        onChange={handleSelectChange}
                        options={currentInvestmentSectors}
                        showSearch
                       
                    />
                     <Investor />

                    {/* <div className="text-end">
                        <Buttons color="success" label="Submit" onClick={handleSubmit} />
                    </div> */}
                </div>
            </Heading>
        </div>
    );
};

export default InvestmentSectorCard;


            {/* Submitted Data Table */}
            {/* <div className="flex flex-col mt-6">
                <h2 className="text-center mb-4 font-bold">Submitted Investment Sectors</h2>
                <table className="table-auto w-full border border-gray-300">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="px-4 py-2 border">#</th>
                            <th className="px-4 py-2 border">Investment Sector</th>
                        </tr>
                    </thead>
                    <tbody>
                        {submittedData.map((sector, index) => (
                            <tr key={`${sector}-${index}`} className="bg-white">
                                <td className="px-4 py-2 border text-center">{index + 1}</td>
                                <td className="px-4 py-2 border">{sector}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div> */}
       