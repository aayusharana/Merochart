import { Input } from "antd";

interface inputProps {
  placeholder: string
}

const InputField = ({placeholder}:inputProps) => {
  return <>
  <Input placeholder={placeholder}/>
  
  </>
}

export default InputField