// import { create } from 'zustand';
// import { persist } from 'zustand/middleware';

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

// interface ZustandAuthState {
//   user: SignUpProps | SignInProps | null;
//   isAuthenticated: boolean;
//   isLoading: boolean;
// }

// interface ZustandAuthActionsProps {
//   signUpUser: (data: SignUpProps) => void;
//   signInUser: (data: SignInProps) => void;
//   logout: () => void;
// }

// type AuthStore = ZustandAuthState & ZustandAuthActionsProps;

// const authStore = create<AuthStore>()(
//   persist(
//     (set) => ({
//       user: null,
//       isAuthenticated: false,
//       isLoading: true,

//       signInUser: (data: SignInProps) => {
//         set({ user: data, isAuthenticated: true, isLoading: false });
//       },

//       signUpUser: (data: SignUpProps) => {
//         set({ user: data, isAuthenticated: true, isLoading: false });
//       },

//       logout: () => {
//         set({ user: null, isAuthenticated: false, isLoading: false });
//       },
//     }),
//     {
//       name: 'auth-storage', // The key for localStorage
//       partialize: (state) => ({
//         user: state.user,
//         isAuthenticated: state.isAuthenticated,
//       }), // Save only part of the state (optional)
//     }
//   )
// );

// export default authStore;
