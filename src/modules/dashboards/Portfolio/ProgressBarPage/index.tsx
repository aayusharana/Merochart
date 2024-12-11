import React from "react";
import ProgressBar from "@components/ProgressBar/Index";
import AppCard from "@crema/components/AppCard";

const ProgressBarPage: React.FC = () => {
    return (
            <AppCard title=" Status " className="mx-6 p-2 w-full">
                <div className="  w-full grid grid-cols-2 gap-4 ">
                    <div className=" w-1/2">
                        Total Realized Gain/Loss :
                        <ProgressBar
                            percent={70}
                            strokeColor="#B7EB8F"
                            stockWidth={300}
                            //   status="success"
                            //   label="Sales Progress"
                            percentPosition={{ align: 'end', type: 'inner' }}
                            tooltip="This is the sales progress bar"
                            size={[300, 12]} 
                        />
                    </div>
                    <div className=" w-1/2">
                        Total UnRealised Gain/Loss :
                        <ProgressBar
                            percent={40}
                            strokeColor="#B7EB8F"
                            stockWidth={300}
                            //   status="success"
                            //   label="Sales Progress"
                            percentPosition={{ align: 'end', type: 'inner' }}
                            tooltip="This is the sales progress bar"
                            size={[300, 12]} 
                        />
                    </div>

                    <div className=" w-1/2">
                        Total UnRealised Gain/Loss :
                        <ProgressBar
                            percent={30}
                            strokeColor="#B7EB8F"
                            stockWidth={300}
                            //   status="success"
                            //   label="Sales Progress"
                            percentPosition={{ align: 'end', type: 'inner' }}
                            tooltip="This is the sales progress bar"
                            size={[300, 12]} 
                        />
                    </div>

                    <div className=" w-1/2">
                        Total UnRealised Gain/Loss :
                        <ProgressBar
                            percent={90}
                            strokeColor="#B7EB8F"
                            stockWidth={300}
                            //   status="success"
                            //   label="Sales Progress"
                            percentPosition={{ align: 'end', type: 'inner' }}
                            tooltip="This is the sales progress bar"
                            size={[300, 12]} 
                        />
                    </div>
                </div>
                <div >
                </div>
            </AppCard>
    );
};

export default ProgressBarPage;
