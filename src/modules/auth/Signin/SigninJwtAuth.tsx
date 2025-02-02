import { useNavigate } from "react-router-dom";
import { useIntl } from "react-intl";
import { useDispatch } from "react-redux";
import { Checkbox, Form, Input } from "antd";

import IntlMessages from "@crema/helpers/IntlMessages";
// import { useAuthMethod } from '@crema/hooks/AuthHooks';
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
import { loginRedux } from "@crema/context/AppContextProvider/Redux/authSlice";
import { validationRules } from "@components/ReusableInputs/ValidationRules";

const SignInJwtAuth = () => {
  const navigate = useNavigate();
  // const { signInUser } = useAuthMethod();
  const dispatch = useDispatch();
  // const {loginRedux} = useSelector((state: any) => state.auth);

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  const onGoToForgetPassword = () => {
    navigate("/forget-password", { tab: "jwtAuth" } as any);
  };

  function onRememberMe(e: any) { }

  const { messages } = useIntl();

  const clickbtn = async ({ email, password }: any) => {
    try {
      const { data } = await jwtAxios.post("/api/auth/login/", {
        email,
        password,
      });
      if (data) {
        localStorage.setItem("token", data?.access);
        dispatch(loginRedux(data));
        setAuthToken(data?.access);
        setToken(data?.access);
      }
    } catch (error: any) {
      console.log({ error });
    }
  };
  return (
    <StyledSign>
      <StyledSignContent>
        <StyledSignForm
          name="basic"
          initialValues={{
            remember: true,
            email: "crema.demo@gmail.com",
            password: "Pass@1!@all",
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

          <Form.Item
            name="password"
            className="form-field"
            rules={[validationRules.password]}
          >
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
