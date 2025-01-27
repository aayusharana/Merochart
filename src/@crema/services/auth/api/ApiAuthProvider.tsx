// import React, { createContext, useContext, useState, ReactNode } from "react";
// import axios from "axios";
// import { removeToken, setToken } from "@crema/localStorage/tokenUtils";
// import { message } from "antd";
// import { axiosInstance } from "./ApiAuthConfig";
// import { useNavigate } from "react-router-dom";
// // import {
// //   useFirebase,
// //   useFirebaseActions,
// // } from '@crema/services/auth/firebase/FirebaseAuthProvider';

// type AuthContextProps = {
//   user: {
//     id: string;
//     first_name: string;
//     last_name: string;
//     gender: string;
//     email: string;
//   } | null;
//   isAuthenticated: boolean;
//   isLoading: boolean;
// };

// export type SignUpProps = {
//   first_name: string;
//   last_name: string;
//   gender: string;
//   email: string;
//   password: string;
// };

// export type SignInProps = {
//   email: string;
//   password: string;
// };

// type AuthActionsProps = {
//   login: (data: SignInProps) => Promise<void>;
//   register: (data: SignUpProps) => Promise<void>;
//   logout: () => void;
// };

// const AuthContext = createContext<AuthContextProps>({
//   user: null,
//   isAuthenticated: false,
//   isLoading: false,
// });

// const AuthActionsContext = createContext<AuthActionsProps>({
//   login: async () => {},
//   register: async () => {},
//   logout: () => {},
// });

// export const useAuth = () => useContext(AuthContext);
// export const useAuthActions = () => useContext(AuthActionsContext);

// interface AuthProviderProps {
//   children: ReactNode;
// }

// const ApiAuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
//   const navigate = useNavigate();
//   const [authData, setAuthData] = useState<AuthContextProps>({
//     user: null,
//     isAuthenticated: false,
//     isLoading: false,
//   });

//   const login = async ({ email, password }: SignInProps) => {
//     setAuthData({ ...authData, isLoading: true });
//     console.log("start login ... ");
//     console.log({ email, password });

//     try {
//       const data = await axios.post(
//         `https://nepse-trends.arjun.name.np/api/auth/login/`,
//         { email, password }
//       );
//       setToken(data?.data?.access);
//       console.log({data});
//       // console.log(data.access)
//       setAuthData({
//         user: {
//           id: data?.data?.user?.id,
//           first_name: data?.data?.user?.first_name,
//           last_name: data?.data?.user?.last_name,
//           gender: data?.data?.user?.gender,
//           email: data?.data?.user?.email,
//         },
//         isAuthenticated: true,
//         isLoading: false,
//       });
//       message.success("Login successful");
//       navigate("/dashboards/investmentSector");
//     } catch (error) {
//       message.error("Login failed");
//       setAuthData({ ...authData, isAuthenticated: false, isLoading: false });
//     }
//   };

//   const register = async ({
//     first_name,
//     last_name,
//     gender,
//     email,
//     password,
//   }: SignUpProps) => {
//     console.log({ first_name, last_name, gender, email, password });
//     setAuthData({ ...authData, isLoading: true });
//     try {
//       const { data } = await axiosInstance.post("/register/", {
//         first_name,
//         last_name,
//         gender,
//         email,
//         password,
//       });
//       //setToken(data.token);
//       setAuthData({ user: data.data.user, isAuthenticated: true, isLoading: false });
//       message.success("Registration successful");
//     } catch (error) {
//       message.error("Registration failed");
//       setAuthData({ ...authData, isAuthenticated: false, isLoading: false });
//     }
//   };

//   const logout = () => {
//     removeToken();
//     setAuthData({ user: null, isAuthenticated: false, isLoading: false });
//   };

//   return (
//     <AuthContext.Provider value={authData}>
//       <AuthActionsContext.Provider
//         value={{ login, register, logout }}
//       >
//         {children}
//       </AuthActionsContext.Provider>
//     </AuthContext.Provider>
//   );
// };

// export default ApiAuthProvider;
