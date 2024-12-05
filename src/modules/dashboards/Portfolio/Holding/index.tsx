import AppCard from '@crema/components/AppCard';
import { useState } from 'react';
import TableCompo from '@components/TableCompo';
import AppSelect from '@crema/components/AppSelect';
import { CRMType } from '@crema/types/models/dashboards/CRM';

type HoldingStocksType = {
    SN: string;
    symbol: string;
    quantity: number;
    Investment: string;
    PoV: string;
    marketValue: string;
    dailyGainLoss: string;
    LTP: string;
    Unrealised: string;
    Realised: string;
};

const HoldingStocks: HoldingStocksType[] = [
    {
        SN: '1',
        symbol: 'NFS',
        quantity: 10,
        Investment: 'NPR 12,000.00',
        marketValue: 'NPR 14,260.00',
        dailyGainLoss: '-0.28%',
        PoV: 'NPR 1258',
        LTP: 'NPR 1258',
        Unrealised: 'NPR 1258',
        Realised: 'NPR 1258',

    },
    {
        SN: '2',
        symbol: 'Hathy',
        quantity: 10,
        Investment: 'NPR 12,000.00',
        marketValue: 'NPR 14,260.00',
        dailyGainLoss: '-0.28%',
        PoV: 'NPR 1258',
        LTP: 'NPR 1258',
        Unrealised: 'NPR 1258',
        Realised: 'NPR 1258',

    },
    {
        SN: '3',
        symbol: 'Sona',
        quantity: 10,
        Investment: 'NPR 12,000.00',
        marketValue: 'NPR 14,260.00',
        dailyGainLoss: '-0.28%',
        PoV: 'NPR 1258',
        LTP: 'NPR 1258',
        Unrealised: 'NPR 1258',
        Realised: 'NPR 1258',

    },
    {
        SN: '4',
        symbol: 'Uniliver',
        quantity: 10,
        Investment: 'NPR 12,000.00',
        marketValue: 'NPR 14,260.00',
        dailyGainLoss: '-0.28%',
        PoV: 'NPR 1258',
        LTP: 'NPR 1258',
        Unrealised: 'NPR 1258',
        Realised: 'NPR 1258',

    },

];
const columns: ColumnsType<HoldingStocksType> = [
    { title: "SN", dataIndex: "SN", key: "SN" },
    { title: "symbol", dataIndex: "symbol", key: "symbol" },
    { title: "quantity", dataIndex: "quantity", key: "quantity" },
    { title: "LTP", dataIndex: "LTP", key: "LTP" },
    { title: "Investment", dataIndex: "Investment", key: "Investment" },
    { title: "PoV", dataIndex: "PoV", key: "PoV" },
    { title: "marketValue", dataIndex: "marketValue", key: "marketValue" },
    { title: "dailyGainLoss", dataIndex: "dailyGainLoss", key: "dailyGainLoss" },
    { title: "Unrealised", dataIndex: "Unrealised", key: "Unrealised" },
    { title: "Realised", dataIndex: "Realised", key: "Realised" },

];


const MyHolding = () => {
    const [loading, setLoading] = useState(false);
    const handleSelectionType = (data: CRMType) => {
        console.log("data: ", data);
    };

    return (

        <AppCard 
            title={<span className="text-xl font-semibold">My Holding</span>}
            className=" mt-4 pt-4">
            <span className="flex justify-end gap-4 p-2">
                <div className="text-gray-500 font-bold text-xl">
                    Sector:
                    <AppSelect
                        menus={[
                            " Banking",
                            "Microfinance",
                            "Insurence",
                            "Hotels",

                        ]}
                        defaultValue="All Investors"
                        onChange={handleSelectionType}
                    />
                </div>
                <div className="text-gray-500 font-bold text-xl">
                    Company:
                    <AppSelect
                        menus={[
                            "NFS",
                            "HRL",
                            " ULBSL",
                            " Hathy",
                            "SONA",
                        ]}
                        defaultValue="Individual"
                        onChange={handleSelectionType}
                    />
                </div>
            </span>
            <TableCompo<HoldingStocksType>
                columns={columns}
                data={HoldingStocks}
                loading={loading}
                pagination={{ pageSize: 3 }}
                tableColor="pink-50"
                hoverColor
            />
        </AppCard>
    );
};

export default MyHolding;
