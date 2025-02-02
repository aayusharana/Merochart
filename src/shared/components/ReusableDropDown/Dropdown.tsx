import { useState, useEffect } from "react";

interface DropdownProps {
  label?: string;
  options: { value: string; label: string }[];
  onSelect: (value: string) => void;
  defaultValue?: string;
}

const Dropdown: React.FC<DropdownProps> = ({ label, options, onSelect, defaultValue }) => {
  const [selected, setSelected] = useState<string>(defaultValue || options[0]?.value || "");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (defaultValue) {
      setSelected(defaultValue);
      onSelect(defaultValue);
    }
  }, [defaultValue, onSelect]);

  const handleSelect = (value: string) => {
    setSelected(value);
    onSelect(value);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block w-64">
      {label && <label className="block mb-2 text-sm font-medium">{label}</label>}
      <div
        className="bg-white border border-gray-300 rounded-lg shadow-sm p-2 flex justify-between items-center cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{options.find((opt) => opt.value === selected)?.label || "Select an option"}</span>
        <svg
          className={`w-5 h-5 transition-transform ${isOpen ? "rotate-180" : ""}`}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </div>
      {isOpen && (
        <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-lg shadow-lg mt-1 max-h-48 overflow-auto">
          {options.map((option) => (
            <li
              key={option.value}
              className={`p-2 cursor-pointer ${
                selected === option.value ? "bg-blue-500 text-white" : "hover:bg-gray-100"
              }`}
              onClick={() => handleSelect(option.value)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;
