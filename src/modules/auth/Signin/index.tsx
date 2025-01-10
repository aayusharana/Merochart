import ApiAuthProvider from "@crema/services/auth/api/ApiAuthProvider";
import SignInFirebase from "./SigninFirebase";
import SignInApi from "./SignInApi";
import SignInJwtAuth from "./SigninJwtAuth";
import { useAuthUser } from "@crema/hooks/AuthHooks";


const ParentComponent = () => {
  // const { isLoading } = useAuthUser();

  // if (isLoading) {
  //   return <div>Loading...</div>;
  // }
  return (
    <>
      {/* <SignInFirebase /> */}
      <SignInJwtAuth />
      {/* <div>hello</div> */}
    </>
  );
};

export default ParentComponent;
