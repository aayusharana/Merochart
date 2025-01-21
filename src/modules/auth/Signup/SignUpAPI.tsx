// import { Checkbox, Form, Input, message } from "antd";
// import {
//   StyledSignedText,
//   StyledSignFooter,
//   StyledSignIconBtn,
//   StyledSignLinkTag,
//   StyledSignSocialLink,
//   StyledSignUp,
//   StyledSignUpBtn,
//   StyledSignupCheckBox,
//   StyledSignUpContent,
//   StyledSignUpForm,
//   StyledSignupLink,
//   StyledSignUpTestGrey,
// } from "./index.styled";
// import IntlMessages from "@crema/helpers/IntlMessages";
// import { GithubOutlined, GooglePlusOutlined, TwitterOutlined } from "@ant-design/icons";
// import { FaFacebookF } from "react-icons/fa";
// import { useIntl } from "react-intl";
// import { useAuthMethod } from "@crema/hooks/APIAuthHooks";
// import { useState } from "react";
// import { SignUpProps } from "@crema/services/auth/api/ApiAuthProvider";

// const SignUpAPI = () => {
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const { messages } = useIntl();
//   const {login,register, logout} = useAuthMethod();

//   const handleSubmit = async (values: { name: string; email: string; password: string }) => {
//     setIsSubmitting(true);
//     try {
//       await register(values as SignUpProps);
//       message.success("Registration successful!");
//     } catch (error) {
//       message.error("Registration failed. Please try again.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };
//   // {(values:any) => 
//   //   register(values as SignUpProps)}

//   return (
//     <StyledSignUp>
//       <StyledSignUpContent>
//         <StyledSignUpForm
//           name="basic"
//           initialValues={{ remember: true }}
//           onFinish={values => handleSubmit(values as SignUpProps)}
//           >
//           <Form.Item
//             name="name"
//             className="form-field"
//             rules={[{ required: true, message: "Please input your Name!" }]}
//           >
//             <Input placeholder={messages["common.name"] as string} />
//           </Form.Item>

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
//             <Input.Password placeholder={messages["common.password"] as string} />
//           </Form.Item>

//           <Form.Item
//             name="confirmPassword"
//             dependencies={['password']}
//             className="form-field"
//             rules={[
//               { required: true, message: "Please confirm your Password!" },
//               ({ getFieldValue }) => ({
//                 validator(_, value) {
//                   if (!value || getFieldValue('password') === value) {
//                     return Promise.resolve();
//                   }
//                   return Promise.reject(new Error('Passwords do not match!'));
//                 },
//               }),
//             ]}
//           >
//             <Input.Password placeholder={messages["common.retypePassword"] as string} />
//           </Form.Item>

//           <StyledSignupCheckBox
//             className="form-field"
//             name="iAgreeTo"
//             valuePropName="checked"
//           >
//             <Form.Item
//             name="iAgreeTo"
//             valuePropName="checked"
//             rules={[
//               { required: true, message: "You must agree to the terms and conditions!" },
//             ]}
//           >
//             <Checkbox>
//               <IntlMessages id="common.iAgreeTo" />
//             </Checkbox>
//             <StyledSignupLink>
//               <IntlMessages id="common.termConditions" />
//             </StyledSignupLink>
//             </Form.Item>
//           </StyledSignupCheckBox>
          

//           <div className="form-btn-field">
//             <StyledSignUpBtn type="primary" htmlType="submit" disabled={isSubmitting}>
//               {isSubmitting ? "Signing Up..." : <IntlMessages id="common.signup" />}
//             </StyledSignUpBtn>
//           </div>

//           <div className="form-field-action">
//             <StyledSignUpTestGrey>
//               <IntlMessages id="common.alreadyHaveAccount" />
//             </StyledSignUpTestGrey>
//             <StyledSignLinkTag to="/signIn">
//               <IntlMessages id="common.signIn" />
//             </StyledSignLinkTag>
//           </div>
//         </StyledSignUpForm>
//       </StyledSignUpContent>

//       <StyledSignFooter>
//         <StyledSignedText>
//           <IntlMessages id="auth.orSignupWith" />
//         </StyledSignedText>

//         <StyledSignSocialLink>
//           <StyledSignIconBtn shape="circle" icon={<GooglePlusOutlined />} />
//           <StyledSignIconBtn shape="circle" icon={<FaFacebookF />} />
//           <StyledSignIconBtn shape="circle" icon={<GithubOutlined />} />
//           <StyledSignIconBtn shape="circle" icon={<TwitterOutlined />} />
//         </StyledSignSocialLink>
//       </StyledSignFooter>
//     </StyledSignUp>
//   );
// };

// export default SignUpAPI;



// import {
//   GithubOutlined,
//   GoogleOutlined,
//   TwitterOutlined,
// } from "@ant-design/icons";
// import { Checkbox, Form, Input } from "antd";
// import IntlMessages from "@crema/helpers/IntlMessages";
// import { useIntl } from "react-intl";
// import { FaFacebookF } from "react-icons/fa";

// import {
//   StyledSignedText,
//   StyledSignFooter,
//   StyledSignIconBtn,
//   StyledSignLinkTag,
//   StyledSignSocialLink,
//   StyledSignUp,
//   StyledSignUpBtn,
//   StyledSignupCheckBox,
//   StyledSignUpContent,
//   StyledSignUpForm,
//   StyledSignupLink,
//   StyledSignUpTestGrey,
// } from "./index.styled";
// import { useAuthMethod } from "@crema/hooks/APIAuthHooks";
// import { SignUpProps } from "@crema/services/auth/api/ApiAuthProvider";

// const SignUpAPI = () => {
//   const { messages } = useIntl();
//   const {login,register, logout} = useAuthMethod();
  

//   return (
//     <StyledSignUp>
//       <StyledSignUpContent>
//         <StyledSignUpForm
//           name="basic"
//           initialValues={{ remember: true }}
//           onFinish={(values: any) =>
//            register(values as SignUpProps)
//           }
//         >
//           <Form.Item
//             name="FirstName"
//             className="form-field"
//             rules={[{ required: true, message: "Please input your First Name!" }]}
//           >
//             <Input placeholder={messages["common.first_name"] as string} />
//           </Form.Item>

//           <Form.Item
//             name="LastName"
//             className="form-field"
//             rules={[{ required: true, message: "Please input your LastName!" }]}
//           >
//             <Input placeholder={messages["common.last_name"] as string} />
//           </Form.Item>

//           <Form.Item
//             name="Gender"
//             className="form-field"
//             rules={[{ required: true, message: "Please input your Gender!" }]}
//           >
//             <Input placeholder={messages["common.gender"] as string} />
//           </Form.Item>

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

//           <Form.Item
//             name="confirmPassword"
//             className="form-field"
//             rules={[
//               {
//                 required: true,
//                 message: "Please input your Retype Password!",
//               },
//             ]}
//           >
//             <Input.Password
//               placeholder={messages["common.retypePassword"] as string}
//             />
//           </Form.Item>

//           <StyledSignupCheckBox
//             className="form-field"
//             name="iAgreeTo"
//             valuePropName="checked"
//           >
//             <Checkbox>
//               <IntlMessages id="common.iAgreeTo" />
//             </Checkbox>
//             <StyledSignupLink>
//               <IntlMessages id="common.termConditions" />
//             </StyledSignupLink>
//           </StyledSignupCheckBox>

//           <div className="form-btn-field">
//             <StyledSignUpBtn type="primary" htmlType="submit">
//               <IntlMessages id="common.signup" />
//             </StyledSignUpBtn>
//           </div>

//           <div className="form-field-action">
//             <StyledSignUpTestGrey>
//               <IntlMessages id="common.alreadyHaveAccount" />
//             </StyledSignUpTestGrey>
//             <StyledSignLinkTag to="/signIn">
//               <IntlMessages id="common.signIn" />
//             </StyledSignLinkTag>
//           </div>
//         </StyledSignUpForm>
//       </StyledSignUpContent>

//       <StyledSignFooter>
//         <StyledSignedText>
//           <IntlMessages id="auth.orSignupWith" />
//         </StyledSignedText>

//         <StyledSignSocialLink>
//           <StyledSignIconBtn
//             shape="circle"
//             //onClick={() => logInWithPopup("google")}
//             icon={<GoogleOutlined />}
//           />
//           <StyledSignIconBtn
//             shape="circle"
//             //onClick={() => logInWithPopup("facebook")}
//             icon={<FaFacebookF />}
//           />
//           <StyledSignIconBtn
//             shape="circle"
//             icon={<GithubOutlined />}
//             //onClick={() => logInWithPopup("github")}
//           />
//           <StyledSignIconBtn
//             shape="circle"
//             icon={<TwitterOutlined />}
//             //onClick={() => logInWithPopup("twitter")}
//           />
//         </StyledSignSocialLink>
//       </StyledSignFooter>
//     </StyledSignUp>
//   );
// };

// export default SignUpAPI;
