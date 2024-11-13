// import { Col } from "antd";
import AppLoader from "@crema/components/AppLoader";
import AppAnimate from "@crema/components/AppAnimate";
import AppRowContainer from "@crema/components/AppRowContainer";


import { useGetDataApi } from "@crema/hooks/APIHooks";
import { FormType } from "@crema/types/models/dashboards/Form";
import { useState } from "react";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";







const FormPage = () => {
const [data, setData] = useState({ 
    userId: "",
    title: "",
    body: ""
});
console.log(data , "hdfhhdhdhdhd######")

// const { fetchStart , fetchSuccess , fetchError} = useInfoViewActionsContext();
// const handleInputChange =( field: string , value:string | number) => {
//     setData((prevData) =>({

//     }))
// }
const handleSubmit = async () => {

}

    const [{ apiData: crmData, loading }] =
        useGetDataApi<FormType>("/dashboard/crm");

    return (
        <>
            {loading ? (
                <AppLoader />
            ) : (
                <AppAnimate animation="transition.slideUpIn" delay={200}>
                    <AppRowContainer delay={150}>


                        <div className="  flex justify-center items-center w-full">
                            hello form
                        </div>
                        <div className="">
                            <div style={{
                                gap: '10px',
                                textAlign: 'center',
                                alignItems: 'center',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                marginTop: '30px'
                            }}>
                                <label>User iD</label>
                                <input
                                    type="number"
                                    placeholder="Enter User ID"
                                    value={data.userId}
                                    onChange={(e:any) => setData(e.target.value)}
                                />
                                <label>Title</label>
                                <input
                                    type="text"
                                    placeholder="Enter Title"
                                    value={data.title}
                                    onChange={(e:any) => setData(e.target.value)}

                                />
                                <label>Body</label>
                                <textarea
                                    placeholder="Enter Body"
                                    value={data.body}
                                    onChange={(e:any) => setData(e.target.value)}
                                />
                                <button onClick={handleSubmit}>Submit</button>
                            </div>
                        </div>




                    </AppRowContainer>
                </AppAnimate>
            )}
        </>
    );
};

export default FormPage;
