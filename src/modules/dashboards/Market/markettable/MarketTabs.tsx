import { useState } from "react";
import TurnoverTable from "./TurnoverTable";
import VolumeTable from "./VolumeTable";
import TransactionTable from "./TransactionTable";
import AppCard from "@crema/components/AppCard";

const MarketTabs = () => {
  const [activeTab, setActiveTab] = useState<
    "turnover" | "volume" | "transaction"
  >("turnover");

  return (
    <AppCard className="mt-4 h-full flex flex-col">
      <div className="flex space-x-2 mb-2 mt-2">
        <button
          onClick={() => setActiveTab("turnover")}
          className={`px-4 py-2 text-sm font-semibold rounded-t ${
            activeTab === "turnover"
              ? "bg-blue-400 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Top Turnover
        </button>
        <button
          onClick={() => setActiveTab("volume")}
          className={`px-4 py-2 text-sm font-semibold rounded-t ${
            activeTab === "volume"
              ? "bg-blue-400 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Top Volume
        </button>
        <button
          onClick={() => setActiveTab("transaction")}
          className={`px-4 py-2 text-sm font-semibold rounded-t ${
            activeTab === "transaction"
              ? "bg-blue-400 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Top Transaction
        </button>
      </div>

      <div className="flex-grow min-h-[300px] p-2">
        {activeTab === "turnover" && <TurnoverTable />}
        {activeTab === "volume" && <VolumeTable />}
        {activeTab === "transaction" && <TransactionTable />}
      </div>
    </AppCard>
  );
};

export default MarketTabs;
