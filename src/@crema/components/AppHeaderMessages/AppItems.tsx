import { Link } from "react-router-dom";
import AppCard from "../AppCard";
import { useEffect } from "react";

const AppItems = ({ item }: any) => {
  const changeState = (name: string) => {
    if (name === "Portfolio") {
      localStorage.setItem("activeRoute", "Portfolio");
    } else if (name === "Financial") {
      localStorage.setItem("activeRoute", "Financial");
    } else if (name === "Investor") {
      localStorage.setItem("activeRoute", "Investor");
    } else if (name === "Technical") {
      localStorage.setItem("activeRoute", "Technical");
    }
  };
  return (
    <Link
      to={item.link}
      className="flex items-center p-2 rounded-md"
      onClick={() => changeState(item.name)}
    >
      <AppCard className="item-hover p-2 gap-2 ">
        <div className="flex justify-center items-center">
          <img
            src={item.image}
            alt={item.name}
            className="w-10 h-10 rounded-full object-cover"
          />
        </div>
        <h3 className="text-sm font-medium">{item.name}</h3>
      </AppCard>
    </Link>
  );
};

export default AppItems;
