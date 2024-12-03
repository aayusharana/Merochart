import Buttons from '../../../../shared/components/Button';
import { useState } from 'react';
import Heading from '../../../../shared/components/Heading';

const InvestmentSectorCard = () => {
    const [data, setData] = useState<{ currentInvestmentSectors: string }>({
        currentInvestmentSectors: '',
    });

    const [submittedData, setSubmittedData] = useState<string[]>([]);

    // Handle select change
    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setData({
            currentInvestmentSectors: e.target.value, // Store the selected value
        });
    };

    // Handle form submission
    // const handleSubmit = () => {
    //     if (data.currentInvestmentSectors) {
    //         setSubmittedData((prev) => [...prev, data.currentInvestmentSectors]);
    //         setData({ currentInvestmentSectors: '' }); // Clear the select input
    //     }
    // };

    return (
        <>
            <div>
                <Heading title="Investment Sector">
                    <div className="flex flex-col space-y-2">
                        <h4 className=" font-bold text-[18px]">Current Investment Sector</h4>
                        <select
                            value={data.currentInvestmentSectors}
                            onChange={handleSelectChange}
                            className="p-1 border border-gray-300 rounded"
                        >
                            <option value="">Select Type</option>
                            <option value="IPO">IPO (Initial Public Offering)</option>
                            <option value="Mutual Funds and ETFs">Mutual Funds and ETFs</option>
                            <option value="Private Equity and Venture Capital">Private Equity and Venture Capital</option>
                            <option value="Bonds and Fixed Income">Bonds and Fixed Income</option>
                            <option value="Real Estate Investment Trusts (REITs)">
                                Real Estate Investment Trusts (REITs)
                            </option>
                            <option value="Cryptocurrency and Blockchain Investments">
                                Cryptocurrency and Blockchain Investments
                            </option>
                            <option value="Hedge Funds">Hedge Funds</option>
                            <option value="Crowdfunding Investments">Crowdfunding Investments</option>
                        </select>
                        {/* <div className="text-end">
                            <Buttons color="success" label="Submit" onClick={handleSubmit} />
                        </div> */}
                    </div>
                </Heading>
            </div>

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
        </>
    );
};

export default InvestmentSectorCard;
