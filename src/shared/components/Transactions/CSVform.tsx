// import { useState } from "react";
// import Buttons from "../Button";
// import { FaUpload } from "react-icons/fa";
// import { Button, Input } from "antd";
// import Toaster from "../Toaster"; // Adjust import path for your Toaster component
// import { RiLoader2Fill } from "react-icons/ri";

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
//       console.log("File ready for upload:", file);

//       // Simulate file upload success
//       setTimeout(() => {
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
//   };

//   return (
    
//     <>
//      <form onSubmit={handleSubmit}>
//          <div
//           className="mb-4 border-2 border-gray-300 border-dashed rounded p-4 text-center"
//           onDragOver={handleDragOver}
//           onDragLeave={handleDragLeave}
//           onDrop={handleDrop}
//         >
//         {/* <Buttons 
//       color="success" 
//       label="Import Portfolio" 
//       variant="" 
//       icon={<RiLoader2Fill className="mr-2 h-24 w-24 animate-spin" />}
//       className="w-full py-28 text-lg" disabled>  
//       </Buttons> */}
//            <div className="flex flex-col items-center justify-center pb-6 pt-5">
//                 <svg
//                   className="mb-4 h-8 w-8 text-gray-500 "
//                   aria-hidden="true"
//                   xmlns="http://www.w3.org/2000/svg"
//                   fill="none"
//                   viewBox="0 0 20 16"
//                 >
//                   <path
//                     stroke="currentColor"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
//                   />
//                 </svg>
//                 <p className="mb-2 text-sm text-gray-500 ">
//                   <span className="font-semibold">Click to upload</span> or drag
//                   and drop
//                 </p>
//                 <p className="text-xs text-gray-500 ">
//                   {' '}
//                   Upload your csv file.
//                 </p>
//               </div>
//           <Input
//             type="file"
//             id="csvFile"
//             accept=".csv"
//             className="hidden"
//             onChange={handleFileChange}
//           />
//         </div>
//         {file && (
//           <p className="text-sm text-green-500">
//             File selected: {file.name}
//           </p>
//         )}
//         {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
//         <Buttons
//           color="success"
//           label="Upload"
//           icon={<FaUpload />}
//           className="bg-green-600 text-white p-2 rounded"
//           type="submit"
//         />
//       </form>
//       <p className="text-xs text-gray-500 mt-4">
//         Note: Please upload only valid CSV files.
//       </p>

//       {/* Success Toaster */}
//       {showSuccessToaster && (
//         <Toaster
//           text="Success Toast"
//           type="success"
//           message="Success!"
//           description="Done !!"
//           position="bottom-right"
//         />
//       )}

//       {/* Error Toaster */}
//       {showErrorToaster && (
//         <Toaster
//           text="Error Toast"
//           type="error"
//           message="Error!"
//           description="Something went wrong!"
//           position="bottom-right"
//         />
//       )}
   
//       </>
//     )}
  


// export default CSVUploadForm;

import { useState } from "react";
import Buttons from "../Button";
import { FaUpload } from "react-icons/fa";
import { Input } from "antd";
import Toaster from "../Toaster"; // Adjust import path for your Toaster component
import { RiLoader2Fill } from "react-icons/ri";

const CSVUploadForm = () => {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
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
      setLoading(true);

      // Simulate file upload success
      setTimeout(() => {
        setLoading(false);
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
    <>
      <form onSubmit={handleSubmit}>
      <div
  className="mb-4 border-2 border-gray-300 border-dashed rounded p-4 text-center"
  onDragOver={handleDragOver}
  onDragLeave={handleDragLeave}
  onDrop={handleDrop}
  role="button"
  aria-label="CSV File Upload Area"
>
  <label htmlFor="csvFile" className="cursor-pointer">
    <div className="flex flex-col items-center justify-center pb-6 pt-5">
      <svg
        className="mb-4 h-8 w-8 text-gray-500"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 20 16"
      >
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
        />
      </svg>
      <p className="mb-2 text-sm text-gray-500">
        <span className="font-semibold">Click to upload</span> or drag and drop
      </p>
      <p className="text-xs text-gray-500">Upload your CSV file.</p>
    </div>
  </label>
  <Input
    type="file"
    id="csvFile"
    accept=".csv"
    className="hidden"
    onChange={handleFileChange}
  />
</div>

          
      </form>

     

      {/* Success Toaster */}
      {showSuccessToaster && (
        <Toaster
          text="Upload Success"
          type="success"
          message="File Uploaded Successfully!"
          description="Your CSV file has been uploaded."
          position="bottom-right"
        />
      )}

      {/* Error Toaster */}
      {showErrorToaster && (
        <Toaster
          text="Upload Error"
          type="error"
          message="Upload Failed!"
          description="Please select a valid CSV file."
          position="bottom-right"
        />
      )}
    </>
  );
};

export default CSVUploadForm;


