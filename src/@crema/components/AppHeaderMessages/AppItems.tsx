import { Link } from "react-router-dom";

import AppCard from "../AppCard";

interface AppItem {
  id: number;
  image: string;
  name: string;
  link: string;
}

const AppItems = ({ item }: { item: AppItem }) => {
  return (
    <Link
      to={item.link}
      target="_blank"
      className="flex flex-col items-center rounded-md m-1 "
    >
      <AppCard className=" w-full flex flex-col items-center py-2">
        <div className="flex justify-center items-center mb-2">
          <img
            src={item.image}
            alt={item.name}
            className="w-10 h-10 rounded-full object-cover"
          />
        </div>
        <h3 className="text-sm font-medium text-center truncate text-ellipsis">
          {item.name}
        </h3>
      </AppCard>
    </Link>
  );
};

export default AppItems;
