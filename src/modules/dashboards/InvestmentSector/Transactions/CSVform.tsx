// import { useState } from "react";
// import Buttons from "../../../../shared/components/Button";
// import { Input } from "antd";
// import Toaster from "../../../../shared/components/Toaster"; // Adjust import path for your Toaster component
// import { MdFileDownloadDone } from "react-icons/md";

// const CSVUploadForm = () => {
//   const [file, setFile] = useState<File | null>(null);
//   const [loading, setLoading] = useState<boolean>(false);
//   const [error, setError] = useState<string>("");
//   const [showSuccessToaster, setShowSuccessToaster] = useState<boolean>(false);
//   const [showErrorToaster, setShowErrorToaster] = useState<boolean>(false);

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const selectedFile = e.target.files ? e.target.files[0] : null;
//     validateFile(selectedFile);
//   };

//   const validateFile = (selectedFile: File | null) => {
//     if (selectedFile) {
//       if (selectedFile.type === "text/csv") {
//         setFile(selectedFile);
//         setError("");
//       } else {
//         setFile(null);
//         setError("Only CSV files are allowed!");
//       }
//     }
//   };

//   const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
//     e.preventDefault();
//   };

//   const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
//     e.preventDefault();
//   };

//   const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
//     e.preventDefault();
//     const droppedFile = e.dataTransfer.files[0];
//     validateFile(droppedFile);
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (file) {
//       setLoading(true);

//       // Simulate file upload success
//       setTimeout(() => {
//         setLoading(false);
//         setShowSuccessToaster(true);
//         setShowErrorToaster(false);

//         // Clear the file and toaster after a short delay
//         setTimeout(() => {
//           setFile(null);
//           setShowSuccessToaster(false);
//         }, 3000);
//       }, 1000);
//     } else {
//       setShowErrorToaster(true);
//       setTimeout(() => setShowErrorToaster(false), 3000);
//     }
//     console.log(file);
//   };

//   return (
//     <>
//       <form onSubmit={handleSubmit}>
//         <div
//           className="mb-4 border-2 border-gray-300 border-dashed rounded p-4 text-center"
//           onDragOver={handleDragOver}
//           onDragLeave={handleDragLeave}
//           onDrop={handleDrop}
//           role="button"
//           aria-label="CSV File Upload Area"
//         >
//           <label htmlFor="csvFile" className="cursor-pointer">
//             <div className="flex flex-col items-center justify-center pb-6 pt-5">
//               <svg
//                 className="mb-4 h-8 w-8 text-gray-500"
//                 aria-hidden="true"
//                 xmlns="http://www.w3.org/2000/svg"
//                 fill="none"
//                 viewBox="0 0 20 16"
//               >
//                 <path
//                   stroke="currentColor"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
//                 />
//               </svg>
//               <p className="mb-2 text-sm text-gray-500">
//                 <span className="font-semibold">Click to upload</span> or drag
//                 and drop
//               </p>
//               <p className="text-xs text-gray-500">Upload your CSV file.</p>
//             </div>
//           </label>
//           <Input
//             type="file"
//             id="csvFile"
//             accept=".csv"
//             className="hidden"
//             onChange={handleFileChange}
//           />
//         </div>

//         {/* Show file name */}
//         {file && (
//           <div className="mb-4 text-sm text-gray-600">
//             <p>Selected file: 
//               <img src={file.name} alt="file" width="200" height="200" />
           
//            </p>
//           </div>
//         )}
//         <div className="flex justify-end mb-4">
//         <Buttons
//         color="success" 
//         label="Submit CSV file"
//         icon= { <MdFileDownloadDone size={20} />}
//         type="submit" 
//         loading={loading}
//         onClick={handleSubmit}
//         />
//         </div>
        
       
//       </form>
      

//       {/* Success Toaster */}
//       {showSuccessToaster && (
//         <Toaster
//           text="Upload Success"
//           type="success"
//           message="File Uploaded Successfully!"
//           description="Your CSV file has been uploaded."
//           position="bottom-right"
//         />
//       )}

//       {/* Error Toaster */}
//       {showErrorToaster && (
//         <Toaster
//           text="Upload Error"
//           type="error"
//           message="Upload Failed!"
//           description="Please select a valid CSV file."
//           position="bottom-right"
//         />
//       )}
//     </>
//   );
// };

// export default CSVUploadForm;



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
