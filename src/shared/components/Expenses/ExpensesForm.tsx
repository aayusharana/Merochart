import React, { useState } from "react";
import { Input, Select, DatePicker, Upload, Form } from "antd";
import { FaFileInvoice, FaCalendarAlt, FaDollarSign, FaFileUpload } from "react-icons/fa";
import Buttons from "../Button";
import { MdDone } from "react-icons/md";
import DataTables from "../CapitalPage/Tables";

interface FormData {
  key: number; // Unique key for each row
  expenseTitle: string;
  account: string;
  payeeName: string;
  paymentMethod: string;
  category: string;
  amount: string;
  dateOfPayment: string;
  remarks: string;
  attachedFile: string | null;
}

const { Option } = Select;

const ExpenseForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    key: 0,
    expenseTitle: "",
    account: "",
    payeeName: "",
    paymentMethod: "",
    category: "",
    amount: "",
    dateOfPayment: "",
    remarks: "",
    attachedFile: null,
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [tableData, setTableData] = useState<FormData[]>([]);

  const handleInputChange = (key: keyof FormData, value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      [key]: value,
    }));
  };

  const handleFileUpload = (file: File) => {
    setFormData((prevData) => ({
      ...prevData,
      attachedFile: file.name,
    }));
  };

  const handleSubmit = () => {
    setTableData((prevData) => [
      ...prevData,
      { ...formData, key: Date.now() }, // Generate a unique key
    ]);
    setFormData({
      key: 0,
      expenseTitle: "",
      account: "",
      payeeName: "",
      paymentMethod: "",
      category: "",
      amount: "",
      dateOfPayment: "",
      remarks: "",
      attachedFile: null,
    });
    setCurrentStep(1);
  };

  const columns = [
    { title: "Expense Title", dataIndex: "expenseTitle", key: "expenseTitle" },
    { title: "Account", dataIndex: "account", key: "account" },
    { title: "Payee Name", dataIndex: "payeeName", key: "payeeName" },
    { title: "Payment Method", dataIndex: "paymentMethod", key: "paymentMethod" },
    { title: "Category", dataIndex: "category", key: "category" },
    { title: "Amount", dataIndex: "amount", key: "amount" },
    { title: "Date of Payment", dataIndex: "dateOfPayment", key: "dateOfPayment" },
    { title: "Remarks", dataIndex: "remarks", key: "remarks" },
    { title: "Attached File", dataIndex: "attachedFile", key: "attachedFile" },
  ];

  const nextStep = () => setCurrentStep((prev) => prev + 1);
  const prevStep = () => setCurrentStep((prev) => prev - 1);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold text-gray-700">Add Expense</h2>
      </div>
      <div className="overflow-y-auto px-4 py-2">
        <Form
          layout="vertical"
          onFinish={handleSubmit} // Ensure this triggers the form submission
          className="space-y-4"
        >
          {currentStep === 1 && (
            <div className="grid grid-cols-2 gap-6">
              <Form.Item
                label="Expense Title"
                name="expenseTitle"
                rules={[{ required: true, message: "Please select an expense title!" }]}
              >
                <Select
                  placeholder="Select Expense Title"
                  suffixIcon={<FaFileInvoice className="text-gray-500" />}
                  onChange={(value) => handleInputChange("expenseTitle", value)}
                >
                  <Option value="office">Office Supplies</Option>
                  <Option value="travel">Travel Expenses</Option>
                  <Option value="utilities">Utilities</Option>
                </Select>
              </Form.Item>
              <Form.Item
                label="Account"
                name="account"
                rules={[{ required: true, message: "Please select an account!" }]}
              >
                <Select
                  placeholder="Select Account"
                  onChange={(value) => handleInputChange("account", value)}
                >
                  <Option value="savings">Savings</Option>
                  <Option value="business">Business</Option>
                </Select>
              </Form.Item>
              <Form.Item
                label="Payee Name"
                name="payeeName"
                rules={[{ required: true, message: "Please enter the payee's name!" }]}
              >
                <Input
                  placeholder="Enter Payee Name"
                  onChange={(e) => handleInputChange("payeeName", e.target.value)}
                />
              </Form.Item>
              <Form.Item
                label="Payment Method"
                name="paymentMethod"
                rules={[{ required: true, message: "Please select a payment method!" }]}
              >
                <Select
                  placeholder="Select Payment Method"
                  onChange={(value) => handleInputChange("paymentMethod", value)}
                >
                  <Option value="cash">Cash</Option>
                  <Option value="credit">Credit Card</Option>
                  <Option value="bankTransfer">Bank Transfer</Option>
                </Select>
              </Form.Item>
            </div>
          )}
          {currentStep === 2 && (
            <div className="grid grid-cols-2 gap-6">
              <Form.Item
                label="Expense Category"
                name="category"
                rules={[{ required: true, message: "Please select a category!" }]}
              >
                <Select
                  placeholder="Select Category"
                  onChange={(value) => handleInputChange("category", value)}
                >
                  <Option value="marketing">Marketing</Option>
                  <Option value="operations">Operations</Option>
                </Select>
              </Form.Item>
              <Form.Item
                label="Amount"
                name="amount"
                rules={[{ required: true, message: "Please enter an amount!" }]}
              >
                <Input
                  type="number"
                  suffix={<FaDollarSign className="text-gray-500" />}
                  placeholder="Enter Amount"
                  onChange={(e) => handleInputChange("amount", e.target.value)}
                />
              </Form.Item>
            </div>
          )}
          {currentStep === 3 && (
            <div className="grid grid-cols-2 gap-6">
              <Form.Item
                label="Date of Payment"
                name="dateOfPayment"
                rules={[{ required: true, message: "Please select a date!" }]}
              >
                <DatePicker
                  style={{ width: "100%" }}
                  suffixIcon={<FaCalendarAlt className="text-gray-500" />}
                  onChange={(date, dateString) =>
                    handleInputChange("dateOfPayment", dateString)
                  }
                />
              </Form.Item>
              <Form.Item label="Attach File" name="attachedFile">
                <Upload
                  beforeUpload={(file) => {
                    handleFileUpload(file);
                    return false;
                  }}
                  maxCount={1}
                >
                  <Buttons
                    color="success"
                    label="Upload"
                    icon={<FaFileUpload />}
                    className="w-40 h-11 bg-green-500 text-white rounded hover:bg-green-600 transition"
                  />
                </Upload>
              </Form.Item>
              <Form.Item label="Remarks" name="remarks">
                <Input.TextArea
                  rows={3}
                  placeholder="Enter remarks"
                  onChange={(e) => handleInputChange("remarks", e.target.value)}
                />
              </Form.Item>
            </div>
          )}
          <div className="flex justify-between items-center mt-4">
            {currentStep > 1 && (
              <Buttons color="success" label="Previous" onClick={prevStep} />
            )}
            {currentStep < 3 ? (
              <Buttons color="success" label="Next" onClick={nextStep} />
            ) : (
              <Buttons
                color="success"
                label="Add"
                htmlType="submit" // Ensure this triggers form submission
                icon={<MdDone size={15} />}
              />
            )}
          </div>
        </Form>
      </div>
      <div className="mt-6">
        {tableData.length > 0 && <DataTables columns={columns} data={tableData} />}
      </div>
    </div>
  );
};

export default ExpenseForm;
