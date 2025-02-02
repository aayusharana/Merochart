import React from 'react';

const Signin = React.lazy(
  () => import('../../../modules/auth/Signin'),
);
const Signup = React.lazy(() => import('../../../modules/auth/Signup'));
const ForgotPassword = React.lazy(
  () => import('../../../modules/auth/ForgetPassword/ForgetPasswordJwtAuth'),
);
const ConfirmSignupAwsCognito = React.lazy(
  () => import('../../../modules/auth/Signup/ConfirmSignupAwsCognito'),
);
// const ResetPasswordAwsCognito = React.lazy(
//   () => import('../../../modules/auth/ForgetPassword/ResetPasswordAwsCognito'),
// );
const ResetPasswordForm = React.lazy(
  () => import('../../../modules/auth/ForgetPassword/ResetPasswordForm/'),
);
export const authRouteConfig = [
  {
    path: '/',
    element: <Signin />,
  },
  {
    path: '/signin',
    element: <Signin />,
  },
  {
    path: '/signup',
    element: <Signup />,
  },
  {
    path: '/forget-password',
    element: <ForgotPassword />,
  },
  {
    path: '/confirm-signup',
    element: <ConfirmSignupAwsCognito />,
  },
  // {
  //   path: '/reset-password',
  //   element: <ResetPasswordAwsCognito />,
  // },
  // {
  //   path: '/reset-password ',
  //   element: <ResetPassword />,
  // },
  {
    path: '/reset/password/:uid/:token',
    element: <ResetPasswordForm />,
  },
];

