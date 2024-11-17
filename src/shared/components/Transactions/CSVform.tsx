import { useState } from "react";
import Buttons from "../Button";
import { FaUpload } from "react-icons/fa";
import { Input } from "antd";
import Toaster from "../Toaster"; // Adjust import path for your Toaster component

const CSVUploadForm = () => {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string>("");
  const [showSuccessToaster, setShowSuccessToaster] = useState<boolean>(false);
  const [showErrorToaster, setShowErrorToaster] = useState<boolean>(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files ? e.target.files[0] : null;
    validateFile(selectedFile);
  };

  const validateFile = (selectedFile: File | null) => {
    if (selectedFile) {
      if (selectedFile.type === "text/csv") {
        setFile(selectedFile);
        setError("");
      } else {
        setFile(null);
        setError("Only CSV files are allowed!");
      }
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    validateFile(droppedFile);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (file) {
      console.log("File ready for upload:", file);

      // Simulate file upload success
      setTimeout(() => {
        setShowSuccessToaster(true);
        setShowErrorToaster(false);

        // Clear the file and toaster after a short delay
        setTimeout(() => {
          setFile(null);
          setShowSuccessToaster(false);
        }, 3000);
      }, 1000);
    } else {
      setShowErrorToaster(true);
      setTimeout(() => setShowErrorToaster(false), 3000);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <form onSubmit={handleSubmit}>
        <div
          className="mb-4 border-2 border-gray-300 border-dashed rounded p-4 text-center"
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <p className="text-sm font-medium text-gray-700">
            Drag and drop a CSV file here, or click to browse
          </p>
          <Input
            type="file"
            id="csvFile"
            accept=".csv"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>
        {file && (
          <p className="text-sm text-green-500">
            File selected: {file.name}
          </p>
        )}
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        <Buttons
          color="success"
          label="Upload"
          icon={<FaUpload />}
          className="bg-green-600 text-white p-2 rounded"
          type="submit"
        />
      </form>
      <p className="text-xs text-gray-500 mt-4">
        Note: Please upload only valid CSV files.
      </p>

      {/* Success Toaster */}
      {showSuccessToaster && (
        <Toaster
          text="Success Toast"
          type="success"
          message="Success!"
          description="Done !!"
          position="bottom-right"
        />
      )}

      {/* Error Toaster */}
      {showErrorToaster && (
        <Toaster
          text="Error Toast"
          type="error"
          message="Error!"
          description="Something went wrong!"
          position="bottom-right"
        />
      )}
    </div>
  );
};

export default CSVUploadForm;
