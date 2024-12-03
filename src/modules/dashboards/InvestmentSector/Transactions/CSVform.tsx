import { useState } from "react";
import { Input } from "antd";
import { MdFileDownloadDone } from "react-icons/md";
import Buttons from "../../../../shared/components/Button";
import Toaster from "../../../../shared/components/Toaster"; // Adjust the import path

interface CSVUploadFormProps {
  onFileSubmit: (file: File | null) => Promise<void>;
  onFileValidate?: (file: File | null) => boolean;
  successMessage?: string;
  errorMessage?: string;
  buttonLabel?: string;
  width?: string; // Accept width as a prop
  height?: string; // Accept height as a prop
}

const CSVUploadForm: React.FC<CSVUploadFormProps> = ({
  onFileSubmit,
  onFileValidate = (file) => file?.type === "text/csv", // Default validation: only CSV files
  successMessage = "File Uploaded Successfully!",
  errorMessage = "Only CSV files are allowed!",
  buttonLabel = "Submit CSV File",
  width = "700px", // Default width
  height = "500px", // Default height
}) => {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [showSuccessToaster, setShowSuccessToaster] = useState<boolean>(false);
  const [showErrorToaster, setShowErrorToaster] = useState<boolean>(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files ? e.target.files[0] : null;
    if (onFileValidate(selectedFile)) {
      setFile(selectedFile);
      setShowErrorToaster(false);
    } else {
      setFile(null);
      setShowErrorToaster(true);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => e.preventDefault();

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (onFileValidate(droppedFile)) {
      setFile(droppedFile);
      setShowErrorToaster(false);
    } else {
      setFile(null);
      setShowErrorToaster(true);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (file) {
      setLoading(true);
      try {
        await onFileSubmit(file);
        setShowSuccessToaster(true);
        setFile(null);
        console.log("File uploaded successfully", file);
      } catch {
        setShowErrorToaster(true);
      } finally {
        setLoading(false);
        setTimeout(() => setShowSuccessToaster(false), 3000);
      }
    } else {
      setShowErrorToaster(true);
      setTimeout(() => setShowErrorToaster(false), 3000);
    }
  };

  return (
    <div
      className="flex flex-col items-center justify-center p-6 bg-gray-50 border border-gray-200 rounded-lg shadow-md"
      style={{ width, height }}
    >
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center w-full h-full"
      >
        <div
          className="flex flex-col items-center justify-center w-full h-full border-2 border-dashed border-gray-300 rounded-lg bg-white hover:bg-gray-50 cursor-pointer"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          role="button"
          aria-label="CSV File Upload Area"
        >
          <label htmlFor="csvFile" className="flex flex-col items-center">
            <svg
              className="h-10 w-10 text-blue-500"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 20 16"
              aria-hidden="true"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
              />
            </svg>
            <p className="mt-2 text-sm text-gray-600">
              <span className="font-medium text-blue-500">Click to upload</span>{" "}
              or drag and drop
            </p>
            <p className="text-xs text-gray-500">Supported format: CSV</p>
          </label>
          <Input
            type="file"
            id="csvFile"
            accept=".csv"
            className="hidden"
            onChange={handleFileChange}
          />
          {file && (
            <div className="mt-2 text-sm text-gray-600">
              <p>Selected file: {file.name}</p>
            </div>
          )}
        </div>

        <div className="mt-4 w-full">
          <Buttons
            color="primary"
            label={buttonLabel}
            icon={<MdFileDownloadDone size={20} />}
            htmlType="submit"
            loading={loading}
            className="w-full"
          />
        </div>
      </form>

      {showSuccessToaster && (
        <Toaster
          text="Upload Success"
          type="success"
          message={successMessage}
          position="bottom-right"
        />
      )}

      {showErrorToaster && (
        <Toaster
          text="Upload Error"
          type="error"
          message={errorMessage}
          position="bottom-right"
        />
      )}
    </div>
  );
};

export default CSVUploadForm;


// import React, { useState } from "react";
// import { Upload, message } from "antd";
// import type { UploadProps } from "antd";
// import { MdFileDownloadDone } from "react-icons/md";

// interface CSVUploadFormProps {
//   onFileSubmit: (file: File | null) => Promise<void>;
//   onFileValidate?: (file: File | null) => boolean;
//   successMessage?: string;
//   errorMessage?: string;
//   buttonLabel?: string;
//   multiple?: boolean;
//   width?: string; 
//   height?: string; 
//   uploadEndpoint?: string; // Endpoint for file upload
// }

// const CSVUploadForm: React.FC<CSVUploadFormProps> = ({
//   onFileSubmit,
//   onFileValidate = (file) => file?.type === "text/csv",
//   successMessage = "File uploaded successfully.",
//   errorMessage = "File upload failed.",
//   buttonLabel = "Submit CSV File",
//   multiple = false,
//   width = "700px", 
//   height = "500px",
//   uploadEndpoint = "",
// }) => {
//   const [file, setFile] = useState<File | null>(null);
//   const [loading, setLoading] = useState(false);


//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//         const selectedFile = e.target.files ? e.target.files[0] : null;
//         if (onFileValidate(selectedFile)) {
//           setFile(selectedFile);
//         } else {
//           setFile(null);
//         }
//       }
//   const props: UploadProps = {
//     name: "file",
//     multiple,
//     action: uploadEndpoint,
//     onChange(info) {
//       const { status } = info.file;
//       if (status === "uploading") {
//         setLoading(true);
//       } else if (status === "done") {
//         message.success(successMessage);
//         onFileSubmit(info.file.originFileObj || null);
//       } else if (status === "error") {
//         message.error(errorMessage);
//       }
//       setLoading(false);
//     },
//     onDrop(e) {
//       console.log("Dropped files", e.dataTransfer.files);
//     },
//   };

//   return (
//     <div
//       className="flex flex-col items-center justify-center p-6 bg-gray-50 border border-gray-200 rounded-lg shadow-md"
//       style={{ width, height }}
//     >
//     <Upload.Dragger {...props}>
//       <p className="ant-upload-drag-icon">
//         < MdFileDownloadDone />
//       </p>
//       <p className="ant-upload-text">Click or drag file to this area to upload</p>
//       <p className="ant-upload-hint">
//         Supports {multiple ? "multiple" : "single"} file upload. Only CSV files are allowed.
//       </p>
//     </Upload.Dragger>
//     </div>
//   );
// };

// export default CSVUploadForm;
