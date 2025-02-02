import { useNavigate } from "react-router-dom";
import { useIntl } from "react-intl";
import { useDispatch, useSelector } from "react-redux";
import { Checkbox, Form, Input } from "antd";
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
import {  loginSet, } from '@store/authSlice';
import { validationRules } from "@components/ReusableInputs/ValidationRules";
import { useState } from "react";
import AppLoader from "@crema/components/AppLoader";
import { loginRequest, loginSet } from "../../../Redux/authSlice";

const SignInJwtAuth = () => {
  const navigate = useNavigate();
  // const { signInUser } = useAuthMethod();
  const dispatch = useDispatch();
  const { isLoading } = useSelector((state: any) => state.auth);
  const [loading, setLoading] = useState(false);

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  const onGoToForgetPassword = () => {
    navigate("/forget-password", { tab: "jwtAuth" } as any);
  };
  // TODO:- remember me logic
  function onRememberMe(e: any) {}

  const { messages } = useIntl();

  const clickbtn = async ({ email, password }: any) => {
    try {
      setLoading(true);
      dispatch(loginRequest());
      const { data } = await jwtAxios.post("/api/auth/login/", {
        email,
        password,
      });

      if (data) {
        setLoading(false);
        dispatch(loginSet(data));
        // dispatch(setUserData(data));
        localStorage.setItem("token", data?.access);
        setAuthToken(data?.access);
        setToken(data?.access);
        navigate("/dashboards/portolio");
      }
    } catch (error: any) {
      console.log({ error });
      dispatch(loginSet({ user: null, access: null }));
    }
  };
  // <AppLoader />
  return (
    <StyledSign>
      <StyledSignContent>
        <StyledSignForm
          name="basic"
          initialValues={{
            remember: true,
            email: "",
            password: "",
          }}
          onFinish={(values) => clickbtn(values as SignInProps)}
          onFinishFailed={onFinishFailed}
        >
          <Form.Item
            name="email"
            className="form-field"
            rules={[validationRules.email]}
          >
            <Input placeholder={messages["common.email"] as string} />
          </Form.Item>

          <Form.Item name="password" className="form-field">
            <Input.Password
              placeholder={messages["common.password"] as string}
            />
          </Form.Item>
          <StyledRememberMe>
            <Checkbox onChange={onRememberMe}>
              <IntlMessages id="common.rememberMe" />
            </Checkbox>

            <StyledSignLink onClick={onGoToForgetPassword}>
              <IntlMessages id="common.forgetPassword" />
            </StyledSignLink>
          </StyledRememberMe>

          <div className="form-btn-field">
            <SignInButton type="primary" htmlType="submit">
              <IntlMessages id="common.login" />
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
