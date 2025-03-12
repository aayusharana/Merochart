import React, { useEffect, useState } from "react";
import { Button, Col, Form, message, Select } from "antd";
import TableCompo from "@components/TableCompo";
import Modal from "@components/Modal/JayModel";
import jwtAxios from "@crema/services/auth/jwt-auth";
import { useSelector } from "react-redux";
import { MdDelete } from "react-icons/md";
import { FaPlus } from "react-icons/fa";

interface stock {
  id: number;
  name: string;
  close?: number;
  percent_change?: number;
  volume?: number;
  difference?: number;
}

const WatchListAddPage: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [watchlist, setWatchlist] = useState<stock[]>([]);
  const [stockList, setStockList] = useState<any>([]);
  const { Option } = Select;
  const { accessToken } = useSelector((state: any) => state.auth);
  const [selectedStocks, setSelectedStocks] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchStocks = async () => {
      try {
        const response = await jwtAxios.get("/api/stock/?limit=880", {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        setStockList(response?.data?.results);
      } catch (error) {
        console.error("Error fetching stock data:", error);
      }
    };
    fetchStocks();
  }, []);

  const handleSelectStock = (values: number[]) => {
    setSelectedStocks(values);
  };
  
  
  useEffect(() => {
    console.log("Selected Stocks:", selectedStocks);
  }, [selectedStocks]);

  // const handleAddStocks = async () => {
  //   try {
  //     await jwtAxios.post(
  //       "/api/portfolio/watchlist/",
  //       { stock: selectedStocks[0] },
  //       { headers: { Authorization: `Bearer ${accessToken}` } }
  //     );
  //     message.success("Stocks added successfully!");
  //     setSelectedStocks([]);
  //     setModalOpen(false);
  //     fetchWatchlist();
  //   } catch (error: any) {
  //     console.error("Error adding stocks:", error);
  //     message.error(error.response?.data?.error?.[0]);
  //   }
  // };

  const handleAddStocks = async () => {
    try {
      await Promise.all(
        selectedStocks.map((stockId) =>
          jwtAxios.post(
            "/api/portfolio/watchlist/",
            { stock: stockId },
            { headers: { Authorization: `Bearer ${accessToken}` } }
          )
        )
      );
      
      message.success("Stocks added successfully!");
      setSelectedStocks([]);
      setModalOpen(false);
      fetchWatchlist();
    } catch (error: any) {
      console.error("Error adding stocks:", error);
      message.error(error.response?.data?.error?.[0] || "Failed to add stocks");
    }
  };
  

  const fetchWatchlist = async () => {
    setLoading(true);
    try {
      const response = await jwtAxios.get("/api/portfolio/watchlist/", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      setWatchlist(response?.data?.stocks || []);
      console.log("datas", response?.data?.stocks);
    } catch (error) {
      console.error("Error fetching watchlist:", error);
      // message.error("Failed to fetch watchlist");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWatchlist();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      await jwtAxios.delete(`/api/portfolio/watchlist/${id}/`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      setWatchlist((prevList) => prevList.filter((stock) => stock.id !== id));
      message.success("Stock removed from watchlist");
    } catch (error) {
      console.error("Error deleting stock:", error);
      message.error("Failed to delete stock");
    }
  };

  const columns = [
    {
      title: <span style={{ fontSize: "15px", fontWeight: "bold" }}>SN</span>,
      key: "sn",
      render: (_: any, __: stock, index: number) => <div>{index + 1}</div>,
    },
    {
      title: (
        <span style={{ fontSize: "15px", fontWeight: "bold" }}>Stocks</span>
      ),
      dataIndex: "symbol",
      key: "symbol",
      render: (text: any) => (
        <div className="font-bold text-sm text-black">{text}</div>
      ),
    },
    {
      title: <span style={{ fontSize: "15px", fontWeight: "bold" }}>LTP</span>,
      dataIndex: "close",
      key: "close",
      render: (value: any) => (
        <div>{value % 1 === 0 ? value : value.toFixed(1)}</div>
      ),
    },
    {
      title: <span style={{ fontSize: "15px", fontWeight: "bold" }}>%Chg</span>,
      dataIndex: "percent_change",
      key: "percent_change",
      render: (value: any) => (
        <div>{value % 1 === 0 ? value : value.toFixed(2)}</div>
      ),
    },
    {
      title: (
        <span style={{ fontSize: "15px", fontWeight: "bold" }}>Volume</span>
      ),
      dataIndex: "volume",
      key: "volume",
      render: (value: any) => (
        <div>{value % 1 === 0 ? value : value.toFixed(2)}</div>
      ),
    },
    {
      title: (
        <span style={{ fontSize: "15px", fontWeight: "bold" }}>Diff.</span>
      ),
      dataIndex: "difference",
      key: "difference",
      render: (value: any) => (
        <div>{value % 1 === 0 ? value : value.toFixed(2)}</div>
      ),
    },
    {
      title: (
        <span style={{ fontSize: "15px", fontWeight: "bold" }}>Actions</span>
      ),
      dataIndex: "delete",
      key: "delete",
      render: (_: any, record: stock) => (
        <button
          className=" bg-red-400 hover:bg-red-200 text-white rounded-md p-2 "
          onClick={() => handleDelete(record.id)}
        >
          <MdDelete />
        </button>
      ),
    },
  ];

  return (
    <div className="my-4">
      {loading ? (
        <div className="flex justify-center items-center mb-2 w-full h-24">
          <p>Loading watchlist...</p>
        </div>
      ) : watchlist.length === 0 ? (
        <div className="flex justify-center items-center mb-2 w-full h-24">
          <Button
            type="primary"
            onClick={() => setModalOpen(true)}
            className="text-lg py-7 px-7"
          >
            <FaPlus /> Add Watchlist
          </Button>
        </div>
      ) : (
        <>
          <div className="flex justify-start items-center mb-2">
            <Button
              type="primary"
              className="text-lg flex items-center gap-1"
              onClick={() => setModalOpen(true)}
            >
              <FaPlus />
              <span>Add Stock</span>
            </Button>
          </div>
          <TableCompo
            data={watchlist}
            columns={columns}
            loading={loading}
            pagination={false}
            className="bg-white shadow-md rounded-lg thin-rows"
          />
        </>
      )}

      <Modal
        open={modalOpen}
        titleContent={
          <span style={{ color: "blue", font: "bold" }}> WatchList</span>
        }
        content={
          <Col xs={24} md={24}>
            <Form.Item name="stock">
              <Select
                showSearch
                mode="multiple"
                placeholder="Select a stock"
                optionFilterProp="children"
                filterOption={(input: string, option: any) =>
                  option.children.toLowerCase().includes(input.toLowerCase())
                }
                value={selectedStocks}
                onChange={handleSelectStock}
                style={{ border: "2px solid black", borderRadius: "4px" }}
              >
                {stockList.map((stock: any, index: any) => (
                  <Option key={index} value={stock.id}>
                    {stock.name}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
        }
        cancelFn={() => setModalOpen(false)}
        buttons={[
          {
            label: "Add Watchlist",
            onClick: handleAddStocks,
            type: "primary",
            disabled: selectedStocks.length === 0,
          },
        ]}
        width="40%"
        height="auto"
      />
    </div>
  );
};

export default WatchListAddPage;
