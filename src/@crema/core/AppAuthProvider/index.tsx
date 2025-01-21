// import React from 'react';
// import {useInfoViewActionsContext} from '@crema/context/AppContextProvider/InfoViewContextProvider';
// import FirebaseAuthProvider from '@crema/services/auth/firebase/FirebaseAuthProvider';
// import JWTAuthAuthProvider from '@crema/services/auth/jwt-auth/JWTAuthProvider';

// type AppAuthProviderProps = {
//   children: React.ReactNode;
// };

// const AppAuthProvider = ({children}: AppAuthProviderProps) => {
//   const {fetchStart, fetchSuccess, fetchError} = useInfoViewActionsContext();

//   // console.log({fetchStart, fetchSuccess, fetchError});

//   return (
//     <JWTAuthAuthProvider
//       fetchStart={fetchStart}
//       fetchError={fetchError}
//       fetchSuccess={fetchSuccess}
//     >
//       {children}
//     </JWTAuthAuthProvider>
//   );
// };

// export default AppAuthProvider;
