// import SignUpAPI from './SignUpAPI';


// export default SignUpAPI;





import ApiAuthProvider from "@crema/services/auth/api/ApiAuthProvider";
import SignUpAPI from "./SignUpAPI";


const ParentComponent = () => {
  return (
    <ApiAuthProvider>
    
      <SignUpAPI />
      {/* <SignupFirebase /> */}
      
    </ApiAuthProvider>
  );
};

export default ParentComponent;
