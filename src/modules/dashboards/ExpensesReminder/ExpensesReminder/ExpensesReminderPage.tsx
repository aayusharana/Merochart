import AppCard from "@crema/components/AppCard";

import { FaPlus } from "react-icons/fa";

import { useEffect, useState } from "react";
import ReminderTable from "./ReminderTable";
import ReminderForm from "./ReminderForm";
import Buttons from "../../../../shared/components/Button";
import { FourthModel } from "../../../../shared/components/Modal/ModelSize";

interface expensesFormProps {
  expensesTitle: string;
  expensesAccount: string;
  expensesCategory: string;
  expensesAmount: string;
  dateReceivedAD: string;
  dateReceivedBS: string;
  paymentMethod: string;
  payeeName: string;
  file: File | null;
  remarks: string;
  dateRemainderAD: string;
  isRecurring: boolean;
  expensesFrequency: string;
  withInterest: boolean;
  interestRate: string;
}

interface ExeReminder {
  expensesTitle: string;
  expensesAccount: string;
  expensesCategory: string;
  expensesAmount: string;
  dateReceivedAD: string;
  dateReceivedBS: string;
  paymentMethod: string;
  payeeName: string;
  file: File | null;
  remarks: string;
  dateRemainderAD: string;
  isRecurring: boolean;
  expensesFrequency: string;
  withInterest: boolean;
  interestRate: string;
}

interface ExpensesReminder extends ExeReminder {
  key: string;
  tags: string[];
}

const ExpensesReminderPage: React.FC = () => {
  const [isThirdModelOpen, setIsThirdModelOpen] = useState(false);
  const [reminderData, setReminderData] = useState<ExpensesReminder[]>([]);

  const [expensesRemainderData, setexpensesRemainderData] =
    useState<expensesFormProps>({
      expensesTitle: "",
      expensesAccount: "",
      expensesCategory: "",
      expensesAmount: "",
      dateReceivedAD: "",
      dateReceivedBS: "",
      paymentMethod: "",
      payeeName: "",
      file: null,
      remarks: "",
      dateRemainderAD: "",
      isRecurring: false,
      expensesFrequency: "",
      withInterest: false,
      interestRate: "",
    });

  const addExpenses = (exeReminder: ExeReminder) => {
    setReminderData([
      ...reminderData,
      {
        ...exeReminder,
        key: (reminderData.length + 1).toString(),
        tags: [],
      },
    ]);
    setIsThirdModelOpen(false);
  };

  const handleSubmit = () => {
    addExpenses(expensesRemainderData);
  };
  useEffect(() => {
    {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isThirdModelOpen]);

  return (
    <div>
      <AppCard
        className="flex justify-center my-2 transition-all duration-300 ease-in-out"
        style={{
          height: reminderData.length > 0 ? "auto" : "350px",
        }}
      >
        <div className="flex flex-col items-center justify-center p-6 h-[350px]">
          {reminderData.length === 0 && (
            <div className="text-center mb-3 text-xl text-black-700">
              Please Add Expenses Reminder to get started
            </div>
          )}
          <div className={reminderData.length > 0 ? "self-end mb-6" : ""}>
            <Buttons
              color="primary"
              label="Expenses Reminder"
              icon={<FaPlus className="" />}
              variant=""
              htmlType="submit"
              onClick={() => setIsThirdModelOpen(true)}
            />
          </div>

          <FourthModel
            isOpen={isThirdModelOpen}
            onClose={() => setIsThirdModelOpen(false)}
          >
            <h3 className="text-xl font-semibold mb-2">
              Add Expenses Reminder
            </h3>
            <ReminderForm onSubmit={addExpenses} />
          </FourthModel>

          {reminderData.length > 0 && <ReminderTable data={reminderData} />}
        </div>
      </AppCard>
    </div>
  );
};

export default ExpensesReminderPage;
