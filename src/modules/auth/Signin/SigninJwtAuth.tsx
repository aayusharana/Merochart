import { Checkbox, Form, Input, message } from "antd";
import { useState } from "react";
import { useIntl } from "react-intl";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  SignInButton,
  StyledRememberMe,
  StyledSign,
  StyledSignContent,
  StyledSignForm,
  StyledSignLink,
  StyledSignLinkTag,
  StyledSignTextGrey,
} from "./index.styled";
import Spinner from "@/shared/components/Spin/spin";
// import { validationRules } from "@components/ReusableInputs/ValidationRules";
// import { setToken } from "@crema/localStorage/tokenUtils";

import IntlMessages from "@crema/helpers/IntlMessages";
// import { SignInProps } from "@crema/services/auth/firebase/FirebaseAuthProvider";
import { loginWithJwt } from "@crema/services/auth/jwt-auth";
import { setLogin, setLogout } from "@/store/authSlice";

const SignInJwtAuth = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { isRememberMe, user } = useSelector((state: any) => state.auth);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState<boolean>(false);

  // TODO: use antd form to dispaly validation error from server
  // const [form] = Form.useForm();
  const { messages } = useIntl();

  const onFinishFailed = (errorInfo: any) => {
    console.warn("Failed:", errorInfo);
  };

  const onGoToForgetPassword = () => {
    navigate("/forget-password", { tab: "jwtAuth" } as any);
  };
  const onRememberMe = (e: any) => {
    const checked = e.target.checked;
    setRememberMe(checked);
  };

  const onFinish = async ({ email, password }: any) => {
    if (!email && !password) {
      message.error("Please enter email/password");
      return;
    }
    try {
      setLoading(true);
      const res = await loginWithJwt(email, password);
      dispatch(setLogin({ rememberMe }));
      navigate("/portfolio/dashboards");
      message.success("Welcome to Nepsetrends!");
    } catch (error: any) {
      setLoading(false);
      console.error("Login error:", error);
      if (error.status === 401) {
        message.error("No active account found with the given credentials.");
        return;
      }
      message.error("Something went wrong. Please try again later.");
      // } finally {
      //   setLoading(false);
      dispatch(setLogout());
    }
  };

  return (
    <StyledSign>
      <StyledSignContent>
        <StyledSignForm
          name="basic"
          initialValues={{
            rememberMe: rememberMe,
            email: isRememberMe === true ? user?.email : "",
            password: "",
          }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
        >
          <Form.Item
            name="email"
            className="form-field"
            // rules={[validationRules.email]}
          >
            <Input placeholder={messages["common.email"] as string} />
          </Form.Item>

          <Form.Item name="password" className="form-field">
            <Input.Password
              placeholder={messages["common.password"] as string}
            />
          </Form.Item>

          <StyledRememberMe>
            <Checkbox checked={rememberMe} onChange={onRememberMe}>
              <IntlMessages id="common.rememberMe" />
            </Checkbox>

            <StyledSignLink onClick={onGoToForgetPassword}>
              <IntlMessages id="common.forgetPassword" />
            </StyledSignLink>
          </StyledRememberMe>

          <div className="form-btn-field">
            <SignInButton type="primary" htmlType="submit">
              {loading ? <Spinner /> : <IntlMessages id="common.login" />}
              {/* <IntlMessages id="common.login" /> */}
            </SignInButton>
          </div>

          <div className="form-field-action">
            <StyledSignTextGrey>
              <IntlMessages id="common.dontHaveAccount" />
            </StyledSignTextGrey>
            <StyledSignLinkTag to="/signup">
              <IntlMessages id="common.signup" />
            </StyledSignLinkTag>
          </div>
        </StyledSignForm>
      </StyledSignContent>
    </StyledSign>
  );
};

export default SignInJwtAuth;
