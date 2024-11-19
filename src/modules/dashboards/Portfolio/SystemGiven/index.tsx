import AppCard from '@crema/components/AppCard'

const SystemGiven = () => {
  return (
    <AppCard className=" w-1/2 p-2"
                                title=" System Given"
                            >
                                <div className=" space-y-4">
                                    <div className=" flex justify-between  items-center w-full gap-4 ">
                                        <div className="">
                                            Total Signal given
                                        </div>
                                        <div className="">
                                            No
                                        </div>
                                    </div>
                                    <div className=" flex justify-between items-center w-full gap-4 ">
                                        <div className="">
                                            Win
                                        </div>
                                        <div className="">
                                            NO
                                        </div>
                                    </div>
                                    <div className=" flex justify-between items-center w-full gap-4 ">
                                        <div className="">
                                            Loss
                                        </div>
                                        <div className="">
                                            NO
                                        </div>
                                    </div>
                                    <div className=" flex justify-between items-center w-full gap-4 ">
                                        <div className="">
                                            Catch Signals
                                        </div>
                                        <div className="">
                                            - %
                                        </div>
                                    </div>
                                    <div className=" flex justify-between items-center w-full gap-4 ">
                                        <div className="">
                                            Lost Signals
                                        </div>
                                        <div className="">
                                            - %
                                        </div>
                                    </div>
                                    <div className=" flex justify-between items-center w-full gap-4 ">
                                        <div className="">
                                            Accuracy
                                        </div>
                                        <div className="">
                                            - %
                                        </div>
                                    </div>
                                </div>
                            </AppCard>
  )
}

export default SystemGiven
