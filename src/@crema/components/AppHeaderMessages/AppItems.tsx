import AppCard from "../AppCard";

const AppItems = ({ item }) => {
  return (
    <div className="flex items-center p-2 rounded-md space-x-2">
      <AppCard className="item-hover p-4 ">
        <div className=" flex justify-center items-center">
        <img
        src={item.image}
        alt={item.name}
        className="w-10 h-10 rounded-full object-cover "
      />
        </div>
      
      <h3 className="text-sm font-medium">{item.name}</h3>
      </AppCard>
    </div>
  );
};

export default AppItems;
