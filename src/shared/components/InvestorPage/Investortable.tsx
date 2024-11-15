import React from 'react';
import { Table, Tag } from 'antd';
import type { TableProps } from 'antd';

interface DataType {
  key: string;
  firstName: string;
  lastName: string;
  investorType: string;
  remark: string;
  tags: string[];
}

interface CustomTableProps extends TableProps<DataType> {
  data: DataType[];
}

const defaultColumns: TableProps<DataType>['columns'] = [
  {
    title: 'First Name',
    dataIndex: 'firstName',
    key: 'firstName',
  },
  {
    title: 'Last Name',
    dataIndex: 'lastName',
    key: 'lastName',
  },
  {
    title: 'Investor Type',
    dataIndex: 'investorType',
    key: 'investorType',
  },
  {
    title: 'Remark',
    dataIndex: 'remark',
    key: 'remark',
  },
  {
    title: 'Tags',
    key: 'tags',
    dataIndex: 'tags',
    render: (_, { tags }) => (
      <>
        {tags.map((tag) => {
          let color = tag.length > 5 ? 'geekblue' : 'green';
          if (tag === 'primary') {
            color = 'volcano';
          }
          return (
            <Tag color={color} key={tag}>
              {tag.toUpperCase()}
            </Tag>
          );
        })}
      </>
    ),
  },
];

const Investortable: React.FC<CustomTableProps> = ({ data, columns = defaultColumns, ...props }) => (
  <div style={{ height: '100vh', width: '80vw', padding: '1rem' }}>
    <Table<DataType>
      columns={columns}
      dataSource={data}
      rowKey="key"
      scroll={{ y: 'calc(100vh - 150px)' }} 
      pagination={{ pageSize: 10 }}
      {...props}
    />
  </div>
);

export default Investortable;
