import { Button, Col, Form, message, Select, Tooltip } from "antd";
import React, { useCallback, useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { useSelector } from "react-redux";

import { Modal } from "@/shared/components/Modal/ModelSize";
import TableCompo from "@/shared/components/TableCompo";
import { RootState } from "@/store/store";
import AppCard from "@crema/components/AppCard";
import jwtAxios from "@crema/services/auth/jwt-auth";
import { Stock } from "src/utils/type";

const WatchListAddPage: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [watchlist, setWatchlist] = useState<Stock[]>([]);
  const [stockList, setStockList] = useState<Stock[]>([]);
  const { Option } = Select;
  const { accessToken } = useSelector((state: RootState) => state.auth);
  const [selectedStocks, setSelectedStocks] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const fetchStocks = useCallback(async () => {
    try {
      const response = await jwtAxios.get("/api/stock/?limit=880", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      setStockList(
        response.data.results.filter(
          (stock: Stock) => stock.is_tradeable && stock.sector,
        ),
      );
    } catch (error) {
      console.error("Error fetching stock data:", error);
    }
  }, [accessToken]);

  const fetchWatchlist = useCallback(async () => {
    setLoading(true);
    try {
      const response = await jwtAxios.get("/api/portfolio/watchlist/", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      setWatchlist(response?.data?.stocks || []);
    } catch (error) {
      console.error("Error fetching watchlist:", error);
    } finally {
      setLoading(false);
    }
  }, [accessToken]);

  useEffect(() => {
    fetchStocks();
    fetchWatchlist();
  }, [fetchWatchlist, fetchStocks]);

  const filteredStockList = stockList.filter(
    (stock) => !watchlist.some((w) => w.name === stock.name),
  );

  const handleSelectStock = (values: number[]) => {
    setSelectedStocks(values);
  };

  const handleAddStocks = async () => {
    try {
      await Promise.all(
        selectedStocks.map((stockId) =>
          jwtAxios.post(
            "/api/portfolio/watchlist/",
            { stock: stockId },
            { headers: { Authorization: `Bearer ${accessToken}` } },
          ),
        ),
      );
      message.success("Stocks added successfully!");
      setSelectedStocks([]);
      setModalOpen(false);
      await fetchWatchlist();
    } catch (error) {
      console.error("Error adding stocks:", error);
      message.error("Failed to add stocks");
    }
  };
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
      render: (_: number, __: Stock, index: number) => {
        return <div>{(currentPage - 1) * pageSize + index + 1}</div>;
      },
    },

    {
      title: (
        <span style={{ fontSize: "15px", fontWeight: "bold" }}>Stocks</span>
      ),
      dataIndex: "symbol",
      key: "symbol",
      render: (text: string, record: Stock) => (
        <Tooltip placement="top" title={record.name}>
          <div className="font-bold text-sm cursor-pointer inline-block">
            {text}
          </div>
        </Tooltip>
      ),
    },
    {
      title: <span style={{ fontSize: "15px", fontWeight: "bold" }}>LTP</span>,
      dataIndex: "close",
      key: "close",
      render: (value: number) => (
        <div>{value % 1 === 0 ? value : value.toFixed(1)}</div>
      ),
    },
    {
      title: <span style={{ fontSize: "15px", fontWeight: "bold" }}>%Chg</span>,
      dataIndex: "percent_change",
      key: "percent_change",
      render: (value: number) => (
        <div>{value % 1 === 0 ? value : value.toFixed(2)}</div>
      ),
    },
    {
      title: (
        <span style={{ fontSize: "15px", fontWeight: "bold" }}>Volume</span>
      ),
      dataIndex: "volume",
      key: "volume",
      render: (value: number) => (
        <div>{value % 1 === 0 ? value : value.toFixed(2)}</div>
      ),
    },
    {
      title: (
        <span style={{ fontSize: "15px", fontWeight: "bold" }}>Diff.</span>
      ),
      dataIndex: "difference",
      key: "difference",
      render: (value: number) => (
        <div>{value % 1 === 0 ? value : value.toFixed(2)}</div>
      ),
    },
    {
      title: (
        <span style={{ fontSize: "15px", fontWeight: "bold" }}>Actions</span>
      ),
      dataIndex: "delete",
      key: "delete",
      render: (_: Stock, record: Stock) => (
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
    <AppCard className="mt-4">
      <div className="py-2">
        {loading ? (
          <div className="flex justify-center items-center mb-2 w-full ">
            <p>Loading watchlist...</p>
          </div>
        ) : watchlist.length === 0 ? (
          <div className="flex justify-center items-center w-full h-16">
            <Button
              type="primary"
              onClick={() => setModalOpen(true)}
              className="text-sm py-3 px-4"
            >
              <FaPlus /> Add Watchlist
            </Button>
          </div>
        ) : (
          <>
            <div className="font-semibold flex justify-start items-center mb-2">
              <Button
                type="primary"
                className="items-center gap-1"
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
              pagination={{
                current: currentPage,
                pageSize: pageSize,
                onChange: (page) => {
                  setCurrentPage(page);
                },
              }}
              className="bg-white shadow-md rounded-lg thin-rows"
            />
          </>
        )}
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          size="medium"
        >
          <div className="p-4">
            <h2 className="text-blue-500 font-bold mb-4 ">WatchList</h2>

            <Col xs={24} md={24}>
              <Form.Item name="stock">
                <Select
                  showSearch
                  mode="multiple"
                  placeholder="Select a stock"
                  optionFilterProp="children"
                  filterOption={(input, option) => {
                    if (!option || !option.children || !option.value)
                      return false;
                    return (
                      option.children
                        .toString()
                        .toLowerCase()
                        .includes(input.toLowerCase()) ||
                      option.value
                        .toString()
                        .toLowerCase()
                        .includes(input.toLowerCase())
                    );
                  }}
                  value={selectedStocks}
                  onChange={handleSelectStock}
                  className="border-2 border-black rounded"
                  optionLabelProp="label"
                >
                  {filteredStockList?.map((stock) => (
                    <Option
                      label={stock.symbol}
                      key={stock.id}
                      value={stock.id}
                    >
                      {stock.name} ({stock.symbol})
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <div className="mt-6 text-right">
              <button
                onClick={handleAddStocks}
                disabled={selectedStocks.length === 0}
                className={`px-4 py-2 rounded font-semibold text-white transition ${selectedStocks.length === 0 ? "bg-gray-300 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600 cursor-pointer"}`}
              >
                Add Watchlist
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </AppCard>
  );
};
export default WatchListAddPage;
