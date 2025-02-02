import { useState } from 'react';
import { Row, Col } from 'antd'; 
import AppCard from '@crema/components/AppCard';
import TableCompo from '@components/TableCompo';
import AppSelect from '@crema/components/AppSelect';
import { ColumnsType } from 'antd/es/table'; 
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

interface MyHoldingProps {
  sectorData: string[];
  companyData: { symbol: string }[];
}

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
  { title: 'SN', dataIndex: 'SN', key: 'SN', responsive: ['xs', 'sm', 'md', 'lg'] },
  { title: 'Symbol', dataIndex: 'symbol', key: 'symbol' },
  { title: 'Quantity', dataIndex: 'quantity', key: 'quantity' },
  { title: 'LTP', dataIndex: 'LTP', key: 'LTP' },
  { title: 'Investment', dataIndex: 'Investment', key: 'Investment' },
  { title: 'PoV', dataIndex: 'PoV', key: 'PoV' },
  { title: 'Market Value', dataIndex: 'marketValue', key: 'marketValue' },
  { title: 'Daily Gain/Loss', dataIndex: 'dailyGainLoss', key: 'dailyGainLoss' },
  { title: 'Unrealised', dataIndex: 'Unrealised', key: 'Unrealised' },
  { title: 'Realised', dataIndex: 'Realised', key: 'Realised' },
];

const MyHolding: React.FC<MyHoldingProps> = ({ sectorData, companyData }) => {
  const [loading] = useState(false);

  const handleSelectionType = (data: CRMType) => {
    console.log('Selected data:', data);
  };

  return (
    <AppCard className="mt-4 py-4 bg-white shadow-md">
      <Row justify="space-between" className="mb-6">
        <Col xs={24} sm={12} className="text-xl font-semibold text-gray-700">
          My Holding
        </Col>
        <Col xs={24} sm={12}>
          <Row justify="end" gutter={[16, 16]}>
            <Col>
              <div className="text-gray-500 flex gap-2 font-bold items-center">
               <h1 className='text-base'> Sector:</h1>
                <AppSelect
                  menus={sectorData}
                  defaultValue="All Investors"
                  onChange={handleSelectionType}
                />
              </div>
            </Col>
            <Col>
              <div className="text-gray-500 flex gap-2 font-bold items-center">
               <h1 className='text-base'> Company:</h1>
                <AppSelect
                  menus={companyData}
                  defaultValue="Individual"
                  onChange={handleSelectionType}
                />
              </div>
            </Col>
          </Row>
        </Col>
      </Row>
      <TableCompo<HoldingStocksType>
        columns={columns}
        data={HoldingStocks}
        loading={loading}
        pagination={{ pageSize: 5 }}
        tableColor="pink-50"
        hoverColor
        responsive
      />
    </AppCard>
  );
};

export default MyHolding; 