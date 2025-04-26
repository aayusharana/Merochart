import { useCallback, useState } from "react";
import Buttons from "@/shared/components/Button";
import { Modal } from "@/shared/components/Modal/ModelSize";
import { FaPlus } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import InvestorForm from "./InvestorAddForm";

interface NewInvestor {
  id: number;
  first_name: string;
  last_name: string;
  investor_type: string;
  remarks: string;
  is_primary: boolean;
}
interface Investor extends NewInvestor {
  key: string;
  tags: string[];
}

const Investor = () => {
  const [isAddCurrentInvestorModelOpen, setIsAddCurrentInvestorModelOpen] =
    useState(false);
  const [investorData, setInvestorData] = useState<Investor[]>([]);
  const navigate = useNavigate();

  const addInvestor = useCallback(
    (newInvestor: NewInvestor) => {
      setInvestorData((prevData) => [
        ...prevData,
        {
          ...newInvestor,
          key: (prevData.length + 1).toString(),
          tags: newInvestor.is_primary ? ["primary"] : [],
        },
      ]);

      setIsAddCurrentInvestorModelOpen(false);
      navigate("/investor/dashboards");
    },
    [setInvestorData, setIsAddCurrentInvestorModelOpen, navigate]
  );

  return (
    <div>
      <div className="flex flex-row space-x-4 justify-center">
        <Buttons
          color="primary"
          label="Add Current Investor"
          icon={<FaPlus />}
          onClick={() => setIsAddCurrentInvestorModelOpen(true)}
        />

        <Link to="/investor/dashboards">
          <Buttons color="primary" label="Manage Current Investor" />
        </Link>
      </div>

      <Modal
        isOpen={isAddCurrentInvestorModelOpen}
        onClose={() => setIsAddCurrentInvestorModelOpen(false)}
        size="large"
      >
        <InvestorForm
          addInvestorModal={setIsAddCurrentInvestorModelOpen}
          addInvestor={addInvestor}
        />
      </Modal>
    </div>
  );
};

export default Investor;
