import React, { useState } from "react";
import { AutoComplete, Input } from "antd";

const { Search } = Input;

interface SearchInputProps<T> {
  placeholder?: string;
  className?: string;
  style?: React.CSSProperties;
  data: T[];
  renderItem: (item: T) => React.ReactNode; 
  onSearchComplete?: (results: T[]) => void;
}

const SearchInput = <T,>({
  placeholder = "Search...",
  className = "",
  style = {},
  data,
  renderItem,
  onSearchComplete,
}: SearchInputProps<T>) => {
  const [options, setOptions] = useState<{ value: string; label: React.ReactNode }[]>([]);

  const handleSearch = (value: string) => {
    const lowerCasedValue = value.toLowerCase();
    const results = data.filter((item) =>
      JSON.stringify(item).toLowerCase().includes(lowerCasedValue)
    );
    setOptions(
      results.map((item, index) => ({
        value: String(item),
        label: renderItem(item),
      }))
    );
    if (onSearchComplete) onSearchComplete(results);
  };

  return (
    <AutoComplete
      options={options}
      style={{ ...style, maxWidth: "400px" }}
      className={className}
      onSearch={handleSearch}
      placeholder={placeholder}
      allowClear={false} 
      placement="bottomLeft"
    >
      <Search />
    </AutoComplete>
  );
};

export default SearchInput;
