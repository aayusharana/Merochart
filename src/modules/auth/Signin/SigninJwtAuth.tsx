import { useNavigate } from "react-router-dom";
import { useIntl } from "react-intl";
import { useDispatch, useSelector } from "react-redux";
import { Checkbox, Form, Input, message, Spin } from "antd";
import IntlMessages from "@crema/helpers/IntlMessages";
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
import { SignInProps } from "@crema/services/auth/firebase/FirebaseAuthProvider";
import { setToken } from "@crema/localStorage/tokenUtils";
import jwtAxios, { setAuthToken } from "@crema/services/auth/jwt-auth";
import { validationRules } from "@components/ReusableInputs/ValidationRules";
import { useEffect, useState } from "react";
import { loginCheck, loginRequest, loginSet } from "@store/authSlice";
import Spinner from "@components/Spin/spin";


const SignInJwtAuth = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isRememberMe, user } = useSelector((state: any) => state.auth);
  const { isLoading } = useSelector((state: any) => state.auth);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const [form] = Form.useForm();
  const { messages } = useIntl();
 
  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  const onGoToForgetPassword = () => {
    navigate("/forget-password", { tab: "jwtAuth" } as any);
  };
  const onRememberMe = (e: any) => {
    const checked = e.target.checked;
    setRememberMe(checked);
    localStorage.setItem("rememberMe", checked.toString());
  };

  const clickbtn = async ({ email, password }: any) => {
    if (!email) {
      message.error("Please enter email");
      return;
    }
    if (!password) {
      message.error("Please enter password");
      return;
    }
    try {
      setLoading(true);
      dispatch(loginRequest());
  
      const { data } = await jwtAxios.post("/api/auth/login/", {
        email,
        password,
      });
  
      if (data?.user !== null) {
        setLoading(false);
        dispatch(loginSet({ data, rememberMe })); // Pass password to loginSet
        localStorage.setItem("token", data?.access);
        setAuthToken(data?.access);
        setToken(data?.access);
        navigate("/dashboards/portfolio");
        message.success("Welcome to Nepsetrends!");
      }
    }catch (error: any) {
      setLoading(false);
      console.error("Login error:", error);
  
      if (error.response && error.response.status === 401) {
        message.error("No active account found with the given credentials.");
      } else {
        message.error("Something went wrong. Please try again later.");
      }
  
      dispatch(loginSet({ user: null, access: null }));
    }
    finally{
      dispatch(loginCheck())
      setLoading(false);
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
            password:"",
          }}
          onFinish={(values) => clickbtn(values as SignInProps)}
          onFinishFailed={onFinishFailed}
        >
          <Form.Item
            name="email"
            className="form-field"
            // rules={[validationRules.email]}
          >
            <Input placeholder={messages["common.email"] as string} />
          </Form.Item>

          <Form.Item
            name="password"
            className="form-field"
        
          >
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
              {loading ?  <Spinner/>  : <IntlMessages id="common.login" />}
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
