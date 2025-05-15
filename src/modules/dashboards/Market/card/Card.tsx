import { Col, Spin } from "antd";
import { useEffect, useState } from "react";
import dayjs from "dayjs";

import AppRowContainer from "@crema/components/AppRowContainer";
import { NepseDataType } from "@/utils/type";
import AppCard from "@crema/components/AppCard";

import jwtAxios from "@crema/services/auth/jwt-auth";
import {
  CaretDownOutlined,
  CaretUpOutlined,
  LoadingOutlined,
} from "@ant-design/icons";

const Card = () => {
  const [nepseData, setNepseData] = useState<NepseDataType[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const formatNumber = (number: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "decimal",
      currency: "INR",
      notation: "compact",
      maximumFractionDigits: 2,
    }).format(number);
  };

  useEffect(() => {
    const fetchNepseData = async () => {
      setLoading(true);
      try {
        const response = await jwtAxios.get("/api/market/index/?symbol=nepse");
        const data = response.data;
        if (data?.length > 0) {
          setNepseData(data);
        }
      } catch (error) {
        console.error("Error fetching Nepse data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNepseData();
  }, []);

  return (
    <div className="">
      <AppRowContainer delay={150}>
        <Col xs={24} sm={12} lg={9}>
          {loading ? (
            <AppCard className="p-2" style={{ minHeight: 120 }}>
              <div className="flex justify-center items-center h-24">
                <Spin indicator={<LoadingOutlined spin />} size="small" />
              </div>
            </AppCard>
          ) : (
            nepseData &&
            nepseData.map((data: NepseDataType) => (
              <AppCard
                className="p-2 transition-transform duration-200 hover:shadow-lg hover:scale-105"
                key={data.stock.symbol}
                style={{ minHeight: 120, cursor: "pointer" }}
                title={
                  <div>
                    <div className="flex items-center justify-between">
                      <span>{data.stock.symbol}</span>
                      <span className="text-xs text-gray-500 ml-2">
                        NEPAL STOCK EXCHANGE
                      </span>
                    </div>
                    <hr className="my-2" />
                  </div>
                }
              >
                <div>
                  <div className="flex justify-between mt-2">
                    <span className="font-bold text-2xl">{data.close}</span>
                    <span className="flex flex-row items-start space-x-1">
                      <span className="text-base text-gray-800">Turnover</span>
                      <span className="text-xs font-bold text-gray-800 mt-0.5">
                        {formatNumber(data.turnover)}
                      </span>
                    </span>

                    <span
                      className={`flex items-center ${
                        Number(data.percent_change) > 0
                          ? "text-green-600"
                          : Number(data.percent_change) < 0
                            ? "text-red-500"
                            : ""
                      }`}
                    >
                      {Number(data.percent_change) !== 0 && (
                        <span className="mr-1">
                          {Number(data.percent_change) > 0 ? (
                            <CaretUpOutlined />
                          ) : (
                            <CaretDownOutlined />
                          )}
                        </span>
                      )}
                      {data.difference} ({data.percent_change}%)
                    </span>
                  </div>
                  <div className="flex justify-center mt-4 text-xs text-gray-500">
                    {`${dayjs(data.timestamp).format("YYYY MMMM DD")} at ${dayjs().format("hh:mm A")}`}
                  </div>
                </div>
              </AppCard>
            ))
          )}
        </Col>
      </AppRowContainer>
    </div>
  );
};
export default Card;
