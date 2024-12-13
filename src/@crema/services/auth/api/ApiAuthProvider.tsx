import React, { createContext, useContext, useState, ReactNode } from "react";
import axios from "axios";
import { removeToken, setToken } from "@crema/localStorage/tokenUtils";
import { message } from "antd";
import { axiosInstance } from "./ApiAuthConfig";

type AuthContextProps = {
  user: { id: string; name: string; email: string } | null;
  isAuthenticated: boolean;
  isLoading: boolean;
};

export type SignUpProps = {
  name: string;
  email: string;
  password: string;
};

export type SignInProps = {
  email: string;
  password: string;
};

type AuthActionsProps = {
  login: (data: SignInProps) => Promise<void>;
  register: (data: SignUpProps) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextProps>({
  user: null,
  isAuthenticated: false,
  isLoading: false,
});

const AuthActionsContext = createContext<AuthActionsProps>({
  login: async () => {},
  register: async () => {},
  logout: () => {},
});

export const useAuth = () => useContext(AuthContext);
export const useAuthActions = () => useContext(AuthActionsContext);

interface AuthProviderProps {
  children: ReactNode;
}

const ApiAuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [authData, setAuthData] = useState<AuthContextProps>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
  });


  const login = async ({ email, password }: SignInProps) => {
    setAuthData({ ...authData, isLoading: true });
    try {
      const { data } = await axiosInstance.post(`/login`, { email, password });
      setToken(data.token);
      setAuthData({ user: data.user, isAuthenticated: true, isLoading: false });
    } catch (error) {
      message.error("Login failed");
      setAuthData({ ...authData, isAuthenticated: false, isLoading: false });
    }
  };
// const login = async ({ email, password }: SignInProps) => {
//   const navigate = useNavigate();
//   setAuthData({ ...authData, isLoading: true });
  
//   try {
//     const { data } = await axiosInstance.post(`/login`, { email, password });
//     setToken(data.token);
//     setAuthData({ user: data.user, isAuthenticated: true, isLoading: false });

//     // Navigate to the dashboard after successful login
//     navigate("/dashboard");
//   } catch (error) {
//     message.error("Login failed");
//     setAuthData({ ...authData, isAuthenticated: false, isLoading: false });
//   }
// };
  const register = async ({ name, email, password }: SignUpProps) => {
    setAuthData({ ...authData, isLoading: true });
    try {
      const { data } = await axiosInstance.post("/register", { name, email, password });
      setToken(data.token);
      setAuthData({ user: data.user, isAuthenticated: true, isLoading: false });
    } catch (error) {
    message.error("Registration failed");
      setAuthData({ ...authData, isAuthenticated: false, isLoading: false });
    }
  };

  const logout = () => {
    removeToken();
    setAuthData({ user: null, isAuthenticated: false, isLoading: false });
  };

  return (
    <AuthContext.Provider value={authData}>
      <AuthActionsContext.Provider value={{ login, register, logout }}>
        {children}
      </AuthActionsContext.Provider>
    </AuthContext.Provider>
  );
};

export default ApiAuthProvider;
