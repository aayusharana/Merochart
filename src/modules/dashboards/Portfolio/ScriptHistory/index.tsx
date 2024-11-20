import CustomTabs from "@components/Tabs";
import AppCard from "@crema/components/AppCard";
import MyHolding from "../Holding";



type ScriptHistoryType = {
    key: string;
    label: string;
    content: React.ReactNode;
}

const scriptHistoryData: ScriptHistoryType[] = [
    {
        key: '1',
        label: 'Total quentity bought',
        content: <div>
            <MyHolding />
        </div>
    },
    {
        key: '2',
        label: 'Quantity Sold',
        
        content: <div>2nd tabs</div>,
    },
    {
        key: '3',
        label: 'Current Investment',
        content: <div>Third tabs</div>,

    },
    {
        key: '4',
        label: 'Total Holding',
        content: <div>Third tabs</div>,

    },
    {
        key: '5',
        label: 'Current Holding',
        content: <div>Third tabs</div>,

    },
    {
        key: '6',
        label: 'Realised G/L',
        content: <div>Third tabs</div>,

    },
    {
        key: '7',
        label: 'Unrealised G/L',
        content: <div>Third tabs</div>,

    },
    {
        key: '8',
        label: 'Bonus Share',
        content: <div>Third tabs</div>,

    },
    {
        key: '9',
        label: 'WACC',
        content: <div>Third tabs</div>,

    },
   
];

const ScriptHistory = () => {

    return (
        <AppCard className=" my-6">
            <CustomTabs<ScriptHistoryType>
                items={scriptHistoryData}
            />
        </AppCard>
    )
}

export default ScriptHistory;



