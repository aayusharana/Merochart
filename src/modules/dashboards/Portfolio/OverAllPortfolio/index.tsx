import AppCard from "@crema/components/AppCard"

const OverAllPortfolio = () => {
  return (
    <AppCard className=" w-1/2 p-2"
                                title="OverAll Portfolio"
                            >
                                <div className=" flex-col space-y-4">
                                    <div className=" flex justify-between items-center w-full gap-4 ">
                                        <AppCard className="  w-1/2 ">
                                            OverAll Purchase
                                        </AppCard>
                                        <AppCard className=" w-1/2 ">
                                            OverAll Sale
                                        </AppCard>
                                    </div>
                                    <div className=" flex justify-between items-center w-full gap-4 ">
                                        <AppCard className="  w-1/2 ">
                                            Taxes & Commision On Purchase
                                        </AppCard>
                                        <AppCard className=" w-1/2 ">
                                            Capital Gain tax
                                        </AppCard>
                                    </div>
                                    <div className=" flex justify-between items-center w-full gap-4 ">
                                        <AppCard className="  w-1/2 ">
                                            Commision on Sale
                                        </AppCard>
                                        <AppCard className=" w-1/2 ">
                                            Relised Gain/Loss
                                        </AppCard>
                                    </div>
                                </div>
                            </AppCard>

  )
}

export default OverAllPortfolio;
