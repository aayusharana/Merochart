import ApiAuthProvider from "@crema/services/auth/api/ApiAuthProvider";
import SignInFirebase from "./SigninFirebase";
import SignInApi from "./SignInApi";


const ParentComponent = () => {
  return (
    <ApiAuthProvider>
      <SignInApi />
    </ApiAuthProvider>
    
    
    // <>
    // {/* <SignInFirebase /> */}
    // <SignInApi />
    // </>
  );
};

export default ParentComponent;
