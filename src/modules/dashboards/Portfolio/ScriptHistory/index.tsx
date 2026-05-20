import CustomTabs from "@/shared/components/Tabs";
import AppCard from "@crema/components/AppCard";
import Buy from "./Buy";
import Sell from "./Sell";
import Bonus from "./Bonus";

type ScriptHistoryType = {

  key: string;
  label: string;
  content: React.ReactNode;
};

interface ScriptHistoryProps {
  investorId: number;
}

const scriptHistoryData: ScriptHistoryType[] = [
  {

    key: "1",
    label: "Buy History",
    content: (
      <div>
        <Buy />
      </div>
    ),
  },
  {
    key: "2",
    label: "Sell History",
    content: (
      <div>
        <Sell />
      </div>
    ),
  },
  // {
  //   key: "3",
  //   label: "Current Investment",
  //   content: <div>Third tabs</div>,
  // },
  // {
  //   key: "4",
  //   label: "Total Holding",
  //   content: <div>Third tabs</div>,
  // },
  // {
  //   key: "5",
  //   label: "Current Holding",
  //   content: <div>Third tabs</div>,
  // },
  // {
  //   key: "6",
  //   label: "Realised G/L",
  //   content: <div>Third tabs</div>,
  // },
  // {
  //   key: "7",
  //   label: "Unrealised G/L",
  //   content: <div>Third tabs</div>,
  // },
  {
    key: "8",
    label: "Bonus Share",
    content: (
      <div>
        <Bonus />
      </div>
    ),
  },
  // {
  //   key: "9",
  //   label: "WACC",
  //   content: <div>Third tabs</div>,
  // },
];

const   ScriptHistory: React.FC<ScriptHistoryProps> = ({ investorId }) => {
  return (
    <AppCard className=" my-8">
      <CustomTabs items={scriptHistoryData} />
    </AppCard>
  );
};
export default ScriptHistory;