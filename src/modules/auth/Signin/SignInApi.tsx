// import { useNavigate } from "react-router-dom";
// import { Checkbox, Form, Input, message } from "antd";
// import {
//   GithubOutlined,
//   GoogleOutlined,
//   TwitterOutlined,
// } from "@ant-design/icons";
// import { FaFacebookF } from "react-icons/fa";
// import { useIntl } from "react-intl";
// import IntlMessages from "@crema/helpers/IntlMessages";
// import {
//   SignInButton,
//   StyledRememberMe,
//   StyledSign,
//   StyledSignContent,
//   StyledSignedText,
//   StyledSignFooter,
//   StyledSignForm,
//   StyledSignIconBtn,
//   StyledSignLink,
//   StyledSignLinkTag,
//   StyledSignSocialLink,
//   StyledSignTextGrey,
// } from "./index.styled";
// import { SignInProps, useFirebase } from "@crema/services/auth/firebase/FirebaseAuthProvider";
// import { useAuthMethod } from "@crema/hooks/APIAuthHooks";
// import axios from "axios";

// const SignInApi = () => {
//   const navigate = useNavigate();
//   const {login, register, logout} = useAuthMethod();
//   const { messages } = useIntl();

//   const onFinishFailed = (errorInfo: any) => {
//     console.log("Failed:", errorInfo);
//   };
//   const onGoToForgetPassword = () => {
//     navigate("/forget-password");
//   };
//   function onRememberMe() {
//     console.log(`checked`);
//   }

//   //  const loginWithAi = async (values: any) => {
//   //   try {
//   //     const res = await axios.post(`https://nepse-trends.arjun.name.np/api/auth/login/`, values);
//   //     console.log({res})
//   //     // setAuthData({isAuthenticated: true})
//   //     message.success("Login successful");
//   //     navigate("/dashboards/investmentSector");
//   //   } catch (error) {
//   //     message.error("Login failed");
//   //   }
//   // };

//   return (
//     <StyledSign>
//       <StyledSignContent>
//         <StyledSignForm
//           name="basic"
//           // initialValues={{
//           //   remember: true,
//           //   email: "crema.demo@gmail.com",
//           //   password: "Pass@1!@allsss",
//           // }}
//           onFinish={(values) => {
//             console.log("x", values);
//             login(values as SignInProps) 
//             } 
//           }
//           onFinishFailed={onFinishFailed}
//         >
//           <Form.Item
//             name="email"
//             className="form-field"
//             rules={[{ required: true, message: "Please input your Email!" }]}
//           >
//             <Input placeholder={messages["common.email"] as string} />
//           </Form.Item>

//           <Form.Item
//             name="password"
//             className="form-field"
//             rules={[{ required: true, message: "Please input your Password!" }]}
//           >
//             <Input.Password
//               placeholder={messages["common.password"] as string}
//             />
//           </Form.Item>

//           <StyledRememberMe>
//             <Checkbox onChange={onRememberMe}>
//               <IntlMessages id="common.rememberMe" />
//             </Checkbox>
//             <StyledSignLink onClick={onGoToForgetPassword}>
//               <IntlMessages id="common.forgetPassword" />
//             </StyledSignLink>
//           </StyledRememberMe>

//           <div className="form-btn-field">
//             <SignInButton type="primary" htmlType="submit">
//               <IntlMessages id="common.login" />
//             </SignInButton>
//           </div>

//           <div className="form-field-action">
//             <StyledSignTextGrey>
//               <IntlMessages id="common.dontHaveAccount" />
//             </StyledSignTextGrey>
//             <StyledSignLinkTag to="/signup">
//               <IntlMessages id="common.signup" />
//             </StyledSignLinkTag>
//           </div>
//         </StyledSignForm>
//       </StyledSignContent>

//       <StyledSignFooter>
//         <StyledSignedText>
//           <IntlMessages id="common.orLoginWith" />
//         </StyledSignedText>
//         <StyledSignSocialLink>
//           <StyledSignIconBtn
//             //onClick={() => logInWithPopup("google")}
//             icon={<GoogleOutlined />}
//           />
//           <StyledSignIconBtn
//             icon={<FaFacebookF />}
//             //onClick={() => logInWithPopup("facebook")}
//           />
//           <StyledSignIconBtn
//             icon={<GithubOutlined />}
//             //onClick={() => logInWithPopup("github")}
//           />
//           <StyledSignIconBtn
//             icon={<TwitterOutlined />}
//             //onClick={() => logInWithPopup("twitter")}
//           />
//         </StyledSignSocialLink>
//       </StyledSignFooter>
//     </StyledSign>
//   );
// };

// export default SignInApi;
