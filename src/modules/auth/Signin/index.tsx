// import ApiAuthProvider from "@crema/services/auth/api/ApiAuthProvider";
// import SignInFirebase from "./SigninFirebase";
import SignInJwtAuth from "./SigninJwtAuth";
// import { useAuthUser } from "@crema/hooks/AuthHooks";


const ParentComponent = () => {
  return (
    <>
      {/* <SignInFirebase /> */}
      <SignInJwtAuth />
    </>
  );
};

export default ParentComponent;
