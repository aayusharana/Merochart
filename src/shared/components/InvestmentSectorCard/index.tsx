
import Buttons from '../Button'
import { useState } from 'react'
import { ThirdModel } from '../Modal/ModelSize'
import { FaPlusCircle } from 'react-icons/fa'


const InvestmentSectorCard = () => {
    const [isAddCurrentInvestorModelOpen, setIsAddCurrentInvestorModelOpen] = useState(false)
    const [isManageCurrentInvestorModelOpen, setIsManageCurrentInvestorModelOpen] = useState(false)


    const [data, setData] = useState<{ currentInvestmentSectors: string }>({
        currentInvestmentSectors: ''
    })
    console.log(data, "data");

    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setData({
            currentInvestmentSectors: e.target.value, // Store the selected value
        });
    };


    const handleSubmit = async () => {
        console.log("Submitted data:", data);

    }

    return (
        <>
            <div className='flex flex-row m-8 justify-center space-between'>
                {/* first */}
                <div className='p-[50px] '>
                    <h3 className='p-4'>current investor</h3>
                    <div className='flex flex-row space-x-4'>
                        <Buttons
                            color="success"
                            label="Add"
                            variant=""
                            icon={<FaPlusCircle />}
                            onClick={() => setIsAddCurrentInvestorModelOpen(true)}
                            
                        />
                        <Buttons 
                        color="danger" 
                        label="Manage" 
                       
                        variant="" 
                        onClick={() => setIsManageCurrentInvestorModelOpen(true)}
                        />
                    </div>
                </div>
                {/* second */}
                <div className='flex flex-col '>
                    <div className='space-y-4 m-[50px] w-full'>
                        <h3>current investment sector</h3>

                        <select
                            value={data.currentInvestmentSectors}
                            onChange={handleSelectChange}
                            className="p-2 border border-gray-300 rounded"
                        // onChange={(e: any) => setData(e.target.value)}
                        >
                            <option value="">Select Type</option>
                            <option value="ipo"> IPO (Initial Public Offering)</option>
                            <option value="Mutual Funds and ETFs (Exchange-Traded Funds)">Mutual Funds and ETFs (Exchange-Traded Funds)</option>
                            <option value=" Private Equity and Venture Capital"> Private Equity and Venture Capital</option>
                            <option value=" Bonds and Fixed Income"> Bonds and Fixed Income</option>
                            <option value=" Real Estate Investment Trusts (REITs)"> Real Estate Investment Trusts (REITs)</option>
                            <option value=" Cryptocurrency and Blockchain Investments">Cryptocurrency and Blockchain Investments</option>
                            <option value="Hedge Funds">Hedge Funds</option>
                            <option value="Crowdfunding Investments">Crowdfunding Investments</option>

                        </select>
                        <div>



                            <Buttons
                                color="success"
                                label="Submit"
                                variant=""
                                onClick={handleSubmit}
                            />
                        </div>
                    </div>

                </div>
            </div>

            <ThirdModel isOpen={isAddCurrentInvestorModelOpen} onClose={() => setIsAddCurrentInvestorModelOpen(false)}>
                <h3>Add current investor here</h3>
            </ThirdModel>

            <ThirdModel isOpen={isManageCurrentInvestorModelOpen} onClose={() => setIsManageCurrentInvestorModelOpen(false)}>
                <h3>Manage current investor here</h3>
            </ThirdModel>


        </>
    )
}

export default InvestmentSectorCard
