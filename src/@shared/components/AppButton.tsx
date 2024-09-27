import {Button} from "antd";

interface buttonProps{
    level:string;
    type:any;
}

const Buttons = ({level,type}:buttonProps) => {
  return (
     <Button type={type}>{level}</Button>
  )
}

export default Buttons




