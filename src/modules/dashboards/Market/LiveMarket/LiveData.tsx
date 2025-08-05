import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMarketStatus } from "@/store/marketStatusSlice";
import { RootState } from "@/store/store";

const LiveData = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);

  useEffect(() => {
    if (user) {
      dispatch(fetchMarketStatus());
    }
  }, [dispatch, user]);

  return null;
};

export default LiveData;
