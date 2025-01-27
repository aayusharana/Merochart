// import React, {
//   createContext,
//   ReactNode,
//   useContext,
//   useEffect,
//   useState,
// } from "react";
// import { AuthUserType } from "@crema/types/models/AuthUser";
// import jwtAxios, { setAuthToken } from "./index";
// import { setToken } from "@crema/localStorage/tokenUtils";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { AuthUserType } from "@crema/types/models/AuthUser";
import jwtAxios, { setAuthToken } from "./index";
import { setToken } from "@crema/localStorage/tokenUtils";
import { create } from 'zustand'
import { persist } from 'zustand/middleware';

// interface JWTAuthContextProps {
//   user: AuthUserType | null | undefined;
//   isAuthenticated: boolean;
//   isLoading: boolean;
// }

// interface SignUpProps {
//   first_name: string;
//   last_name: string;
//   email: string;
//   password1: string;
//   password2: string;
// }

// interface SignInProps {
//   email: string;
//   password: string;
// }

// interface JWTAuthActionsProps {
//   signUpUser: (data: SignUpProps) => void;
//   signInUser: (data: SignInProps) => void;
//   logout: () => void;
// }

// const JWTAuthContext = createContext<JWTAuthContextProps>({
//   user: null,
//   isAuthenticated: false,
//   isLoading: true,
// });
// const JWTAuthActionsContext = createContext<JWTAuthActionsProps>({
//   signUpUser: () => { },
//   signInUser: () => { },
//   logout: () => { },
// });

// export const useJWTAuth = () => useContext(JWTAuthContext);
// export const useJWTAuthActions = () => useContext(JWTAuthActionsContext);

// interface JWTAuthAuthProviderProps {
//   children: ReactNode;
//   fetchStart: () => void;
//   fetchSuccess: () => void;
//   fetchError: (data: string) => void;
// }

// const JWTAuthAuthProvider: React.FC<JWTAuthAuthProviderProps> = ({
//   children,
//   fetchStart,
//   fetchSuccess,
//   fetchError,
// }) => {
//   const [jwtAuthData, setJWTAuthData] = useState<JWTAuthContextProps>({
//     user: undefined,
//     isAuthenticated: false,
//     isLoading: true,
//   });

//   useEffect(() => {
//     fetchStart();
//     const getAuthUser = async () => {
//       const token = localStorage.getItem("token");

<<<<<<< HEAD
//       if (!token) {
//         setJWTAuthData({
//           user: undefined,
//           isLoading: false,
//           isAuthenticated: false,
//         });
//         return;
//       }
//       setAuthToken(token);
=======
  useEffect(() => {
    fetchStart();
    const getAuthUser = async () => {
      const token = localStorage.getItem("token");
>>>>>>> f9e3a662a096225c26d68fe72248a5e58197a49b

//       // console.log({ token, firebaseData })

<<<<<<< HEAD
//       try {
//         const { data } = await jwtAxios.get("/api/auth/login");
//         setJWTAuthData({
//           user: data.user,
//           isAuthenticated: true,
//           isLoading: false,
//         });
//         fetchSuccess();
//       } catch (error) {
//         setJWTAuthData({
//           user: null,
//           isAuthenticated: false,
//           isLoading: false,
//         });
//         fetchError("Failed to fetch user");
//       }
//     };

//     getAuthUser();
//   }, []);

//   const signInUser = async ({ email, password }: SignInProps) => {
//     fetchStart();
//     try {
//       const { data } = await jwtAxios.post("/api/auth/login/", { email, password });
//       if (data) {
//         localStorage.setItem("token", data?.access);
//         setAuthToken(data?.access);
//         setToken(data?.access);
//         setJWTAuthData({
//           user: data.user,
//           isAuthenticated: true,
//           isLoading: false,
//         });
//         fetchSuccess();
//         console.log({ data })
//       }
//     } catch (error: any) {
//       setJWTAuthData({
//         ...jwtAuthData,
//         isAuthenticated: false,
//         isLoading: false,
//       });
//       console.log({ error })
//       fetchError(error.message);
//     }
//   };
=======
      // console.log({ token, firebaseData })

      try {
        const { data } = await jwtAxios.get("/api/auth/login/");
        setJWTAuthData({
          user: data.user,
          isAuthenticated: true,
          isLoading: false,
        });
        fetchSuccess();
      } catch (error) {
        setJWTAuthData({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });
        fetchError("Failed to fetch user");
      }
    };
>>>>>>> f9e3a662a096225c26d68fe72248a5e58197a49b

//   const signUpUser = async ({
//     first_name,
//     last_name,
//     email,
//     password1,
//     password2,
//   }: SignUpProps) => {
//     fetchStart();
//     try {
//       const { data } = await jwtAxios.post("/api/auth/register", { first_name, last_name, email, password1, password2 });
//       localStorage.setItem("token", data.access);
//       setAuthToken(data.access);
//       setJWTAuthData({
//         user: data.data,
//         isAuthenticated: true,
//         isLoading: false,
//       });
//       fetchSuccess();
//     } catch (error) {
//       setJWTAuthData({
//         ...jwtAuthData,
//         isAuthenticated: false,
//         isLoading: false,
//       });
//       fetchError("Something went wrong");
//     }
//   };

<<<<<<< HEAD
//   const logout = async () => {
//     console.log("logout");
//     localStorage.removeItem("token");
//     setAuthToken('');
//     setJWTAuthData({
//       user: null,
//       isLoading: false,
//       isAuthenticated: false,
//     });
//   };

//   return (
//     <JWTAuthContext.Provider
//       value={{
//         ...jwtAuthData,
//       }}
//     >
//       <JWTAuthActionsContext.Provider
//         value={{
//           signUpUser,
//           signInUser,
//           logout,
//         }}
//       >
//         {children}
//       </JWTAuthActionsContext.Provider>
//     </JWTAuthContext.Provider>
//   );
// };
// export default JWTAuthAuthProvider;
=======
  const signInUser = async ({ email, password }: SignInProps) => {
    fetchStart();
    try {
      const { data } = await jwtAxios.post("/api/auth/login/", { email, password });
      if (data) {
        localStorage.setItem("token", data?.access);
        setAuthToken(data?.access);
        setToken(data?.access);
        setJWTAuthData({
          user: data.user,
          isAuthenticated: true,
          isLoading: false,
        });
        fetchSuccess();
        console.log({ data })
      }
    } catch (error: any) {
      setJWTAuthData({
        ...firebaseData,
        isAuthenticated: false,
        isLoading: false,
      });
      console.log({ error })
      fetchError(error.message);
    }
  };

  const signUpUser = async ({
    first_name,
    last_name,
    email,
    password1,
    password2,
  }: SignUpProps) => {
    fetchStart();
    try {
      const { data } = await jwtAxios.post("/api/auth/register", { first_name, last_name, email, password1, password2 });
      localStorage.setItem("token", data.access);
      setAuthToken(data.access);
      setJWTAuthData({
        user: data.data,
        isAuthenticated: true,
        isLoading: false,
      });
      fetchSuccess();
    } catch (error) {
      setJWTAuthData({
        ...firebaseData,
        isAuthenticated: false,
        isLoading: false,
      });
      fetchError("Something went wrong");
    }
  };

  const logout = async () => {
    console.log("logout");
    localStorage.removeItem("token");
    localStorage.removeItem("activeRoute");
    setAuthToken();
    setJWTAuthData({
      user: null,
      isLoading: false,
      isAuthenticated: false,
    });
  };

  return (
    <JWTAuthContext.Provider
      value={{
        ...firebaseData,
      }}
    >
      <JWTAuthActionsContext.Provider
        value={{
          signUpUser,
          signInUser,
          logout,
        }}
      >
        {children}
      </JWTAuthActionsContext.Provider>
    </JWTAuthContext.Provider>
  );
};
export default JWTAuthAuthProvider;
>>>>>>> f9e3a662a096225c26d68fe72248a5e58197a49b
