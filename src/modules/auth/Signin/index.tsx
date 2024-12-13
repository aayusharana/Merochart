import ApiAuthProvider from "@crema/services/auth/api/ApiAuthProvider";
import SignInApi from "./SigninApi";


const ParentComponent = () => {
  return (
    <ApiAuthProvider>
      <SignInApi />
    </ApiAuthProvider>
  );
};

export default ParentComponent;
