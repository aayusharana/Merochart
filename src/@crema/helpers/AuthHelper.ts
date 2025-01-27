// import {authRole} from '@crema/constants/AppConst';

// export const getUserFromAuth0 = (user: any) => {
//   if (user)
//     return {
//       id: 1,
//       uid: user?.sub,
//       displayName: user?.name,
//       email: user?.email,
//       photoURL: user?.picture,
//       role: authRole.User,
//     };
//   return user;
// };

// export const getUserFromFirebase = (user: any) => {
//   if (user)
//     return {
//       id: 1,
//       uid: user?.uid,
//       displayName: user?.displayName ? user?.displayName : 'Admin',
//       email: user?.email,
//       photoURL: user?.photoURL ? user?.photoURL : '/assets/images/avatar/A11.jpg',
//       role: authRole.User,
//     };
//   return user;
// };
// export const getUserFromAWS = (user: any) => {
//   if (user)
//     return {
//       id: 1,
//       uid: user?.name,
//       displayName: user?.attributes.name ? user?.attributes.name : 'Admin',
//       email: user?.attributes.email,
//       photoURL: user?.photoURL,
//       role: authRole.User,
//     };
//   return user;
// };

// export const getUserFromJwtAuth = (user: any) => {
//   if (user)
//     return {
//       id: 1,
//       uid: user?.id,
//       displayName: user ? user?.first_name : 'Admin',
//       email: user.email,
//       photoURL: user?.photoURL ? user?.photoURL : '/assets/images/avatar/A11.jpg',
//       role: authRole.User,
//     };
//   return user;
// };
//  export const getUserFromAPI = (user: any) => {
//   if (user)
//     return {
//       id: 1,
//       uid: user?.id,
//       displayName: user?.name,
//       email: user?.email,
//       photoURL: user?.avatar,
//       role: authRole.User,
//     };
//   return user;
// };