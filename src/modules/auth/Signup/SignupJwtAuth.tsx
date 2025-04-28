import { Checkbox, Form, Input, message } from "antd";
import IntlMessages from "@crema/helpers/IntlMessages";
import { useIntl } from "react-intl";

import {
  StyledSignLinkTag,
  StyledSignUp,
  StyledSignUpBtn,
  StyledSignupCheckBox,
  StyledSignUpContent,
  StyledSignUpForm,
  StyledSignupLink,
  StyledSignUpTestGrey,
} from "./index.styled";
import { SignUpProps } from "@crema/services/auth/firebase/FirebaseAuthProvider";
import { useDispatch } from "react-redux";
import jwtAxios, { setAuthToken } from "@crema/services/auth/jwt-auth";
import { setToken } from "@crema/localStorage/tokenUtils";
import Spinner from "@/shared/components/Spin/spin";
import { useState } from "react";
import { setLogin } from "@/store/authSlice";
import { useNavigate } from "react-router-dom";

const SignupJwtAuth = () => {
  const navigate = useNavigate();
  const { messages } = useIntl();

  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [isTermsChecked, setIsTermsChecked] = useState(false);

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  const handleRegsiter = async ({
    first_name,
    last_name,
    email,
    password1,
    password2,
  }: any) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      message.error("Failed to register.");
      return;
    }

    try {
      setLoading(true);

      const response = await jwtAxios.post("api/auth/register", {
        first_name,
        last_name,
        email,
        password1,
        password2,
      });

      const data = response.data;

      if (data) {
        dispatch(setLogin({ data }));
        setAuthToken(data?.access);
        setToken(data?.access);
        navigate("/SignIn");

        message.success("Registered successfully.");
      } else {
        message.error("Invalid response from server.");
      }
    } catch (error: any) {
      console.error("Registration error:", error);
      message.error("Failed to register.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <StyledSignUp>
      <StyledSignUpContent>
        <StyledSignUpForm
          name="basic"
          initialValues={{ remember: true }}
          onFinish={(values) => handleRegsiter(values as SignUpProps)}
          onFinishFailed={onFinishFailed}
        >
          <Form.Item
            name="first_name"
            className="form-field"
            rules={[
              { required: true, message: "Please enter your first name!" },
            ]}
          >
            <Input placeholder={"First Name" as string} />
          </Form.Item>
          <Form.Item
            name="last_name"
            className="form-field"
            rules={[
              { required: true, message: "Please enter your last name!" },
            ]}
          >
            <Input placeholder={"Last Name" as string} />
          </Form.Item>

          <Form.Item
            name="email"
            className="form-field"
            rules={[{ required: true, message: "Please enter your Eamil!" }]}
          >
            <Input placeholder={messages["common.email"] as string} />
          </Form.Item>

          <Form.Item name="password1" className="form-field">
            <Input.Password
              placeholder={messages["common.password"] as string}
            />
          </Form.Item>
          <Form.Item name="password2" className="form-field">
            <Input.Password
              placeholder={messages["common.retypePassword"] as string}
            />
          </Form.Item>

          <StyledSignupCheckBox
            className="form-field"
            name="iAgreeTo"
            valuePropName="checked"
          >
            <Checkbox onChange={(e) => setIsTermsChecked(e.target.checked)}>
              <IntlMessages id="common.iAgreeTo" />
            </Checkbox>
            <StyledSignupLink>
              <IntlMessages id="common.termConditions" />
            </StyledSignupLink>
          </StyledSignupCheckBox>

          <div className="form-btn-field">
            <StyledSignUpBtn
              type="primary"
              htmlType="submit"
              disabled={!isTermsChecked || loading}
            >
              {loading ? <Spinner /> : <IntlMessages id="common.signup" />}
            </StyledSignUpBtn>
          </div>

          <div className="form-field-action">
            <StyledSignUpTestGrey>
              <IntlMessages id="common.alreadyHaveAccount" />
            </StyledSignUpTestGrey>
            <StyledSignLinkTag to="/signIn">
              <IntlMessages id="common.signIn" />
            </StyledSignLinkTag>
          </div>
        </StyledSignUpForm>
      </StyledSignUpContent>
    </StyledSignUp>
  );
};

export default SignupJwtAuth;
