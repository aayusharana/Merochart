
import { Button, Input } from 'antd'
import Buttons from '../Button'

const InvestmentSectorCard = () => {
    return (
        <>
                <div className='flex align-center justify-center w-[800px] h-[400px] border-2 border-gray-300 rounded-lg bg-white'>
                    <div className='flex flex-col m-5'>
                    <div className='flex flex-row'>
                        <div className='w-full m-[50px]'>
                            <p className='p-4'>current investor</p>
                            <div className='flex flex-row space-x-4'>
                            <Buttons color="success" label="Add" variant="" /> <br />
                            <Buttons color="danger" label="Manage" variant="" />

                            </div>
                            
                        </div>
                        <div className='flex flex-col w-full '>
                            <div className='space-y-4 m-[50px] w-full'>
                            <p>current investment sector</p>
                            <Input
                                placeholder='Enter investment sector name'
                                value={''}
                            />
                           <Buttons color="success" label="Add" variant="" /> <br />
                            </div>
                          
                        </div>
                    </div>
                    </div>  
                </div> 
               
      

        </>
    )
}

export default InvestmentSectorCard
