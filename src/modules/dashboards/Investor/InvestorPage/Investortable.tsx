import React from 'react';
import { Table, Tag } from 'antd';
import type { TableProps } from 'antd';
import TableCompo from '@components/TableCompo';

interface DataType {
  key: string;
  firstName: string;
  lastName: string;
  investorType: string;
  remark: string;
  tags: string[];
}

interface CustomTableProps{
  data: DataType[];
   onView: (record: any) => void;
  onEdit: (record: any) => void;
  onDelete: (id: number) => void;

}



const Investortable: React.FC<CustomTableProps> = ({
   data,
   onView,
   onEdit,
   onDelete,
  }) => {
  const Columns = [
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
    {
      title: "Actions",
      key: "actions",
      render: (record: any) => (
        <div className="flex gap-2">
          <button
        onClick={() => onView(record)}
        className="bg-green-400 hover:bg-green-500 text-white rounded-md p-2"
      >
        View
      </button>
          <button
            onClick={() => onEdit(record)}
            className="bg-blue-400 hover:bg-blue-500 text-white rounded-md p-2"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(record.id)}
            className="bg-red-400 hover:bg-red-500 text-white rounded-md p-2"
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

 return (
  <TableCompo
  columns={Columns}
  data ={data}
  pagination={{pageSize:5}}
  hoverColor
  size='large'
  />
 )
  }

export default Investortable;
