import { useState } from "react";
import AppCard from "@crema/components/AppCard";
import TopGainers from "./TopGainers";
import TopLoser from "./TopLoser";

const Tabs = () => {
  const [activeTab, setActiveTab] = useState<"gainers" | "losers">("gainers");

  return (
    <AppCard className="mt-4 h-full flex flex-col">
      <div className="flex space-x-2 mb-2 mt-2">
        <button
          onClick={() => setActiveTab("gainers")}
          className={`px-4 py-2 text-sm font-semibold rounded-t ${
            activeTab === "gainers"
              ? "bg-blue-400 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Top Gainers
        </button>
        <button
          onClick={() => setActiveTab("losers")}
          className={`px-4 py-2 text-sm font-semibold rounded-t ${
            activeTab === "losers"
              ? "bg-blue-400 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Top Losers
        </button>
      </div>

      <div className="flex-grow min-h-[300px]">
        {activeTab === "gainers" ? <TopGainers /> : <TopLoser />}
      </div>
    </AppCard>
  );
};

export default Tabs;
