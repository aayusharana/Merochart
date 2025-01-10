import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { AuthUserType } from "@crema/types/models/AuthUser";
import jwtAxios, { setAuthToken } from "./index";
// import { use} from "@crema/context/AppContextProvider/InfoViewContextProvider";

interface JWTAuthContextProps {
  user: AuthUserType | null | undefined;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface SignUpProps {
  first_name: string;
  last_name: string;
  email: string;
  password1: string;
  password2: string;
}

interface SignInProps {
  email: string;
  password: string;
}

interface JWTAuthActionsProps {
  signUpUser: (data: SignUpProps) => void;
  signInUser: (data: SignInProps) => void;
  logout: () => void;
}

const JWTAuthContext = createContext<JWTAuthContextProps>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
});
const JWTAuthActionsContext = createContext<JWTAuthActionsProps>({
  signUpUser: () => { },
  signInUser: () => { },
  logout: () => { },
});

export const useJWTAuth = () => useContext(JWTAuthContext);

export const useJWTAuthActions = () => useContext(JWTAuthActionsContext);

interface JWTAuthAuthProviderProps {
  children: ReactNode;
  fetchStart: () => void;
  fetchSuccess: () => void;
  fetchError: (data: string) => void;
}

const JWTAuthAuthProvider: React.FC<JWTAuthAuthProviderProps> = ({
  children,
  fetchStart,
  fetchSuccess,
  fetchError,
}) => {
  const [firebaseData, setJWTAuthData] = useState<JWTAuthContextProps>({
    user: undefined,
    isAuthenticated: false,
    isLoading: true,
  });

  // const = useInfoViewActionsContext();

  useEffect(() => {
    fetchStart();
    const getAuthUser = () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setJWTAuthData({
          user: undefined,
          isLoading: false,
          isAuthenticated: false,
        });
        return;
      }
      setAuthToken(token);
      jwtAxios
        .post("/api/auth/login")
        .then(({ data }: any) =>
          setJWTAuthData({
            user: data.user,
            isLoading: false,
            isAuthenticated: true,
          }),
          fetchSuccess(),
        )
        .catch(() =>
          setJWTAuthData({
            user: undefined,
            isLoading: false,
            isAuthenticated: false,
          }),
          fetchError("Something went wrong"),
        );
    };

    getAuthUser();
  }, []);

  const signInUser = async ({ email, password }: SignInProps) => {
    fetchStart();
    // console.log({email, password});
    // const { email, password } = data;
    try {
      const { data } = await jwtAxios.post("/api/auth/login/", { email, password });
      console.log({data})
      localStorage.setItem("token", data.access);
      setAuthToken(data.access);
      // const res = await jwtAxios.get("/api/auth/login");
      setJWTAuthData({
        user: data.user,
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
      console.log({ error })
      fetchError("Something went wrong");
    }
    // console.log({data})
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
      // const res = await jwtAxios.get("/auth");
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
