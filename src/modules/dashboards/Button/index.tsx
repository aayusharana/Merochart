import { SearchOutlined } from "@ant-design/icons";
import { DownloadOutlined } from "@ant-design/icons"; 

import Buttons from "../../../shared/components/Button";
import { Dropdown, Flex, MenuProps } from "antd";
import { useState } from "react";

const Button = () => {
  const [loadings, setLoadings] = useState<boolean[]>([]);

  const enterLoading = (index: number) => {
    setLoadings((prevLoadings) => {
      const newLoadings = [...prevLoadings];
      newLoadings[index] = true;
      return newLoadings;
    });

    setTimeout(() => {
      setLoadings((prevLoadings) => {
        const newLoadings = [...prevLoadings];
        newLoadings[index] = false;
        return newLoadings;
      });
    }, 6000);
  };

  const onMenuClick: MenuProps["onClick"] = (e) => {
    console.log("click", e);
  };

  const items = [
    {
      key: "1",
      label: "1st item",
    },
    {
      key: "2",
      label: "2nd item",
    },
    {
      key: "3",
      label: "3rd item",
    },
  ];
  {
    console.log(Buttons, "hhh");
  }
  return (
    <div>
      <Buttons label="hello" danger type="" />
      <Buttons label="ADGFGFJ" type="primary" />
      <Buttons label="ADGFGFJ" type="default" />
      <Buttons label="ADGFGFJ" type="text" />
      <Buttons label="ADGFGFJ" type="link" />
      <Buttons label="AD" type="primary" shape="round" />
      <Buttons label="A" type="primary" shape="circle" />
      <Buttons label="solid" type="dashed" variant="filled" />
      <Buttons
        label="Search"
        type="primary"
        icon={<SearchOutlined />}
        iconPosition="end"
      />
      <Buttons
        label="Search"
        type="primary"
        icon={<SearchOutlined />}
        iconPosition="start"
      />
      <Buttons label="Submit" type="primary" /> <br />
      {/* loading */}
      <Buttons label="Loading" type="primary" loading iconPosition="end" />
      <Buttons
        type="primary"
        label=" Click me!"
        loading={loadings[0]}
        onClick={() => enterLoading(0)}
      />
      <Buttons
        type="primary"
        label=" Click me!"
        loading={loadings[1]}
        onClick={() => enterLoading(1)}
      />
      <Buttons label="Cancel" type="dashed" shape="circle" />
      <br></br>
      <Buttons type="primary" label="Primary" />
      <Buttons type="" disabled label="Primary" />
      <br></br>
      <Buttons type="primary" label="Primary" />
      <Buttons type="" disabled label="Primary" />
      <br></br>
      <Buttons ghost label="ghost" />
      <Buttons type="" disabled label="ghost" />
      <br></br> <br></br>
      {/* Multiple Button */}
      <Flex align="flex-start" gap="small" vertical>
        <Buttons type="primary" label="primary" />
        <Buttons type="" label="secondary" />
        <Dropdown.Button menu={{ items, onClick: onMenuClick }}>
          Actions
        </Dropdown.Button>
      </Flex>
      {/* color and variant */}
      <Buttons color="danger" label="solid" variant="" />
      <Buttons color="success" label="solid" variant="" /> <br />
      <br />
      {/* size */}
      <Buttons type="primary" icon={<DownloadOutlined />} size="small" />
      <Buttons
        type="primary"
        icon={<DownloadOutlined />}
        size="middle"
        shape="round"
      />
      <Buttons
        type="primary"
        icon={<DownloadOutlined />}
        size="large"
        shape="circle"
      />
      <Buttons
        type="primary"
        icon={<DownloadOutlined />}
        size="large"
        label="Download"
      />
      {/* ghost */}
      <Buttons type="" danger ghost label="danger" />
      <Buttons type="" ghost label="primary" />
      {/* block */}
      <Buttons type="primary" block />
      <Buttons type="dashed" disabled block />
      {/* htmltype */}
      <Buttons type="primary" htmlType="submit" label="submit" />
      <Buttons
        type="primary"
        htmlType="submit"
        label="reset"
        onClick={() => alert("Reset Button Clicked")}
      />
    </div>

   
  );
};

export default Button;
