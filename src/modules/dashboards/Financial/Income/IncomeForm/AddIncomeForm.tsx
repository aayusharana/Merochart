import React from "react";
import { Upload, Button } from "antd";
import { FcUpload } from "react-icons/fc";
import Input from "@components/Input";
// import NepaliCalendar from "@components/testing/Calender";
import AppSelect from "@crema/components/AppSelect";
import AddNewSelect from "@crema/components/AddNewSelect";
import CalendarPicker from "@components/CalendarPicker/CalendarPicker";

interface AddIncomeFormProps {
  onCancel: () => void;
  onSubmit: (values: FormValues) => void;
}


const AddIncomeForm: React.FC<AddIncomeFormProps> = ({ formValues, setFormValues }: any) => {


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  };



  const handleDateChange = (adDate: string, bsDate: string) => {
    setFormValues({ ...formValues, recivedAD: adDate, recivedBS: bsDate });
  };

  const handleSelectionType = (field: keyof FormValues , value: string) => {
    setFormValues({ ...formValues, [field]: value });
  };

  const handleFileChange = (file: any) => {
    setFormValues({ ...formValues, attachments: file.name });
    console.log("file: ", file);
  };

  const handleAddNewSelectChange = (value: string) => {
    console.log("Selected Value from AddNewSelect: ", value);
  };

  const handleEnglishDateChange = (adDate: string) => {
    console.log("Selected English Date (AD):", adDate);
  };

  const handleNepaliDateChange = (bsDate: string) => {
    console.log("Selected Nepali Date (BS):", bsDate);
  };

  return (
    <div className="p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          placeholder="Enter Income Title"
          label="Income Title"
          name="incomeTitle"
          value={formValues.incomeTitle}
          onChange={handleInputChange}
        />
        <div className="flex flex-col space-y-1">
          <label className="text-gray-700 font-semibold ml-2 text-xl">Account:</label>
          <AppSelect
            menus={["Account 1", "Account 2", "Account 3"]}
            defaultValue="Account 1"
            onChange={(value) => handleSelectionType("account", value)}
          />
        </div>
        <div className="flex flex-col space-y-1">
          <label className="text-gray-700 font-semibold ml-2 text-xl">Category:</label>
          <AppSelect
            menus={["Category 1", "Category 2", "Category 3"]}
            defaultValue="Category 1"
            onChange={(value) => handleSelectionType("category", value)}
          />
        </div>
        <Input
          label="Amount"
          name="amount"
          value={formValues.amount}
          onChange={handleInputChange}
        />
      </div>
      <div className="my-2">
      <CalendarPicker
          showEnglishPicker={true}
          showNepaliPicker={true}
          onEnglishDateChange={handleEnglishDateChange}
          onNepaliDateChange={handleNepaliDateChange}
          styles={{ gap: "1.2rem", padding: "0.5rem" }}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col space-y-1">
          <label className="text-gray-700 font-semibold text-xl ml-2">Choose Investor:</label>
          <AddNewSelect
            menus={["All Investors", "Top Investors", "New Investors", "Returning Investors"]}
            defaultValue="All Investors"
            onChange={handleAddNewSelectChange}
            fieldName="Investor"
          />
        </div>
        <div className="flex flex-col space-y-1">
          <label className="text-gray-700 font-semibold text-xl ml-2">Payment Method:</label>
          <AppSelect
            menus={["Cash", "Bank", "Mobile"]}
            defaultValue="Bank"
            onChange={(value) => handleSelectionType("paymentMethod", value)}
          />
        </div>
        <div className="flex flex-col space-y-1">
          <label className="text-gray-700 font-semibold text-xl ml-2">Payer Name:</label>
          <AppSelect
            menus={["Anil", "Jay", "John"]}
            defaultValue="Jay"
            onChange={(value) => handleSelectionType("payerName", value)}
          />
        </div>
        <div className="flex flex-col space-y-1">
          <label className="text-gray-700 font-semibold text-xl ml-2">Attachment:</label>
          <Upload
            customRequest={({ file }) => {
              handleFileChange(file);
            }}
            showUploadList={false}
          >
            <Button icon={<FcUpload />}>Upload Attachment</Button>
          </Upload>
        </div>
        <Input
          label="Remarks"
          name="remarks"
          value={formValues.remarks}
          onChange={handleInputChange}
        />
      </div>
      {/* <div className="flex flex-wrap justify-end gap-4 mt-4">
        <Button onClick={onCancel} className="bg-gray-400 text-white rounded-md px-4 py-2">
          Cancel
        </Button>
        <Button onClick={handleFormSubmit} className="bg-green-500 text-white rounded-md px-4 py-2">
          Save
        </Button>
      </div> */}
    </div>
  );
};

export default AddIncomeForm;
