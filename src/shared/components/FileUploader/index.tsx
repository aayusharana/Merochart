import { useRef, useState } from "react";
import { Form } from "antd";
import { IoMdCloudUpload } from "react-icons/io";

interface FileUploadProps {
  label: string;
  onFileSubmit: (file: File | null) => Promise<void>;
  onFileValidate?: (file: File | null) => boolean;
  supportedFormats?: string;
  width?: string;
  height?: string;
  name?: string; // Updated type to be a string for clarity
}

const truncateFileName = (name: string, maxLength: number = 10) => {
  if (name.length <= maxLength) return name;
  const extension = name.split(".").pop();
  const baseName = name.substring(0, maxLength - 3);
  return `${baseName}...${extension}`;
};

const FileUploader: React.FC<FileUploadProps> = ({
  label,
  name,
  onFileSubmit,
  onFileValidate = (file) => !!file,
  supportedFormats = "any format",
  width = "800px",
  height = "300px",
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadFile = async (file: File | null) => {
    if (file && onFileValidate(file)) {
      setErrorMessage("");
      setLoading(true);
      try {
        await onFileSubmit(file);
        console.log("File uploaded successfully:", file);
      } catch {
        setErrorMessage("An error occurred during the upload.");
      } finally {
        setLoading(false);
      }
    } else {
      setErrorMessage("Invalid file format. Please upload a valid file.");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files ? e.target.files[0] : null;
    setFile(selectedFile);
    uploadFile(selectedFile);
  };

  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => e.preventDefault();

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    setFile(droppedFile);
    uploadFile(droppedFile);
  };

  return (
    <div>
      <Form className="flex flex-col">
        <div className="font-semibold pb-3">{label}</div>
        <div
          className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg bg-white hover:bg-gray-50 cursor-pointer"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={handleUploadClick}
          role="button"
          aria-label="File Upload Area"
          style={{ width, height }}
        >
          <label htmlFor="uploadFile" className="flex flex-col items-center">
            <IoMdCloudUpload size={40} className="text-blue-500" />
            <p className="text-sm text-gray-600 flex flex-row justify-center">
              <span className="font-medium text-blue-500 px-2">
                Click to upload
              </span>
              or drag and drop
            </p>
            <p>
              Supported format:
              <span className="px-2 font-bold">{supportedFormats}</span>
            </p>
            <div className="flex flex-col items-center justify-center">
              <input
                type="file"
                ref={fileInputRef}
                style={{
                  position: "absolute",
                  width: "1px",
                  height: "1px",
                  opacity: 0,
                  pointerEvents: "none",
                }}
                onChange={handleFileChange}
              />
            </div>
          </label>
          {file ? (
            <p className="mt-2 text-sm text-gray-600 text-center">
              {truncateFileName(file.name)}
            </p>
          ) : (
            name && (
              <p className="mt-2 text-sm text-gray-600 text-center">
                {truncateFileName(name)}
              </p>
            )
          )}
        </div>
      </Form>
      {errorMessage && (
        <p className="mt-2 text-sm text-red-500 text-center">{errorMessage}</p>
      )}
    </div>
  );
};

export default FileUploader;
