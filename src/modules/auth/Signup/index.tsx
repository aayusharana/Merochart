// import SignUpAPI from './SignUpAPI';


// export default SignUpAPI;

import ApiAuthProvider from "@crema/services/auth/api/ApiAuthProvider";
import SignUpAPI from "./SignUpAPI";
import SignupFirebase from "./SignupFirebase";


const ParentComponent = () => {
  return (
    <ApiAuthProvider>
      <SignUpAPI />
    </ApiAuthProvider>
    // <>
    // <SignupFirebase />
    // </>


  );
};

export default ParentComponent;

