import { Table } from "antd";
import { useState, useEffect } from "react";
import axios from "axios";
import "./index.css"

function ServerSideTable() {
  const [dataSource, setDataSource] = useState([]);
  const [totalPassengers, setTotalPassengers] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchRecords(1, 6);
  }, []);

  const columns = [
    {
      title: "ID",
      dataIndex: "_id",
      key: "_id",
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Trips",
      dataIndex: "trips",
      key: "trips",
    },
    {
      title: "Country",
      dataIndex: "airline.country",
      key: "country",
    },
    {
      title: "Established",
      dataIndex: "established",
      key: "established",
    },
    {
      title: "Head_quaters",
      dataIndex: "head_quaters",
      key: "head_quaters",
    },
    {
      title: "Website",
      dataIndex: "website",
      key: "website",
    },
    {
      title: "Slogan",
      dataIndex: "slogan",
      key: "slogan",
    },
  ];

  const fetchRecords = (page: number, pageSize: number) => {
    setLoading(true);
    axios
      .get(`https://api.instantwebtools.net/v1/passenger?page=${page}&size=${pageSize}`)
      .then((res) => {
        setDataSource(res.data.data);
        setTotalPassengers(res.data.totalPassengers);
        setLoading(false);
      });
      console.log(fetchRecords , "hello")
  };

  return (
    <div>
      <Table
        loading={loading}
        columns={columns}
        dataSource={dataSource}
        pagination={{
          pageSize: 5 ,
          total: totalPassengers,
          onChange: (page, pageSize) => {
            fetchRecords(page, pageSize);
          },
        }}
        bordered
      ></Table>
    </div>
  );
}
export default ServerSideTable;
