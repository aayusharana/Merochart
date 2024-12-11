import { useState } from 'react';
import Buttons from '../../../../shared/components/Button';
import TransactionModel from '../../../../shared/components/TransactionModel';
import CustomTabs from '../../../../shared/components/Tabs';
import 'nepali-datepicker-reactjs/dist/index.css';
import TitleWithButtons from '../../../../shared/components/TitleWithButtons';
import { FourthModel } from '../../../../shared/components/Modal/ModelSize';
import { MdFileDownloadDone } from 'react-icons/md';
import { FaFileImport, FaPlus } from 'react-icons/fa';
import { items } from './Items';
import FileUploader from '../../../../shared/components/FileUploader';

const Transaction = () => {
    const [isAddTransactionModelOpen, setIsAddTransactionModelOpen] = useState(false);
    const [isImportPortfolioModelOpen, setIsImportPortfolioModelOpen] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);

    const handleFileSubmission = async () => {
        if (!file) {
            console.error("No file selected for submission");
            return;
        }

        setLoading(true);
        try {
            // Simulate API call or handle file submission
            console.log("Submitting file:", file);
        } catch (error) {
            console.error("File submission failed", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <TitleWithButtons
                title="Please Add some stocks to get started"
                subTitle="Currently, we do not have any transactions in your portfolio"
                buttons={[
                    <Buttons
                        color="success"
                        label="Add Transaction"
                        icon={<FaPlus />}
                        variant=""
                        onClick={() => setIsAddTransactionModelOpen(true)}
                    />,
                    <Buttons
                        color="success"
                        label="Import Portfolio"
                        variant=""
                        icon={<FaFileImport />}
                        onClick={() => setIsImportPortfolioModelOpen(true)}
                    />,
                ]}
            />

            <TransactionModel
                title="Portfolio-Add Transaction"
                subTitle="Add Transaction to your portfolio"
                isOpen={isAddTransactionModelOpen}
                onClose={() => setIsAddTransactionModelOpen(false)}
            >
                <div className="flex flex-col my-1 p-2 h-[500px]">
                    <CustomTabs items={items} defaultActiveKey="1" />
                </div>
            </TransactionModel>

            <FourthModel
                isOpen={isImportPortfolioModelOpen}
                onClose={() => setIsImportPortfolioModelOpen(false)}
            >
                <div className="flex flex-col m-2">
                    <div className='mb-4'>
                    <h3>Import Portfolio</h3>
                    <p>Upload your recommended CSV file</p>
                    </div>
                    
                    <div className="flex flex-col justify-center items-center">
                        <FileUploader
                            onFileSubmit={(file) => {
                                setFile(file); // Save file for later use
                                return Promise.resolve();
                            }}
                            onFileValidate={(file) => file?.type === "text/csv"} // Validate CSV files
                            supportedFormats="CSV"
                        />

                        <div className="mt-4 w-full flex justify-end items-end">
                            <Buttons
                                color="primary"
                                label="Submit file"
                                icon={<MdFileDownloadDone size={20} />}
                                htmlType="button"
                                onClick={handleFileSubmission}
                                loading={loading}
                                disabled={!file}
                            />
                        </div>
                    </div>
                </div>
            </FourthModel>
        </div>
    );
};

export default Transaction;
