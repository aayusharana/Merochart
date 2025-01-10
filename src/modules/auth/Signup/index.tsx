// export default SignUpAPI;

import ApiAuthProvider from "@crema/services/auth/api/ApiAuthProvider";
import SignUpAPI from "./SignUpAPI";
import SignupFirebase from "./SignupFirebase";
import SignupJwtAuth from "./SignupJwtAuth";


const ParentComponent = () => {
  return (
    // <ApiAuthProvider>
    //   <SignUpAPI />
    // </ApiAuthProvider>
    <>
    {/* <SignupFirebase /> */}
    <SignupJwtAuth />
    </>


  );
};

export default ParentComponent;

