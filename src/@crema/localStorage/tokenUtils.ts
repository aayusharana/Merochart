// export interface UserType {
//     id: string;
//     name: string;
//     email: string;
//     password: string;
//   }

  // Utility functions for managing token and user data in localStorage
export const setToken = (token: string): void => {
    try {
      localStorage.setItem("authToken", btoa(token)); // Store encoded token
    } catch (error) {
      console.error("Failed to set token in localStorage:", error);
    }
  };
  
  export const getToken = (): string | null => {
    try {
      const token = localStorage.getItem("authToken");
      return token ? atob(token) : null; // Decode token when retrieved
    } catch (error) {
      console.error("Failed to get token from localStorage:", error);
      return null;
    }
  };
  
  
  export const removeToken = (): void => {
    try {
      localStorage.removeItem("authToken");
    } catch (error) {
      console.error("Failed to remove token from localStorage:", error);
    }
  };
  
//   export const setUser = (user: UserType): void => {
//     try {
//       localStorage.setItem("authUser", JSON.stringify(user));
//     } catch (error) {
//       console.error("Failed to set user in localStorage:", error);
//     }
//   };
  
//   export const getUser = (): UserType | null => {
//   try {
//     const user = localStorage.getItem("authUser");
//     return user ? JSON.parse(user) : null;
//   } catch (error) {
//     console.error("Failed to parse user data from localStorage:", error);
//     return null;
//   }
// };
  
//   export const removeUser = (): void => {
//     try {
//       localStorage.removeItem("authUser");
//     } catch (error) {
//       console.error("Failed to remove user from localStorage:", error);
//     }
//   };
  