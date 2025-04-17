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
import { SignupCheck, SignupRequest, SignupSet } from "@/store/authSlice";
import { setToken } from "@crema/localStorage/tokenUtils";
import Spinner from "@/shared/components/Spin/spin";
import { useState } from "react";

const SignupJwtAuth = () => {
  const { messages } = useIntl();

  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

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
    const emailPattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!emailPattern.test(email)) {
      message.error("Must be a valid email address!");
      return;
    }

    try {
      setLoading(true);
      dispatch(SignupRequest());

      const { data } = await jwtAxios.post("api/auth/register", {
        first_name,
        last_name,
        email,
        password1,
        password2,
      });

      if (data) {
        localStorage.setItem("token", data?.access);
        dispatch(SignupSet(data.user));
        setAuthToken(data?.access);
        setToken(data?.access);

        message.success("Registration successful!");
      } else {
        message.error(data?.response?.data?.error[0]);
      }
    } catch (error: any) {
      if (error.response) {
        const { data, status } = error.response;

        if (status === 400) {
          if (data?.email) {
            message.error("A user with that email already exists.");
          }
          if (data?.non_field_errors) {
            message.error(data.non_field_errors[0]);
          }
          if (data?.password1 || data?.password2) {
            message.error("Passwords do not match.");
          }
          if (
            data?.error &&
            data.error[0] === "The two password fields didn't match."
          ) {
            message.error(data.error[0]);
          }
        } else if (status === 409) {
          message.error("A user with that email already exists.");
        } else {
          message.error("Something went wrong. Please try again.");
        }
      } else {
        message.error("Network error. Please check your connection.");
      }

      dispatch(SignupSet({ user: null, access: null }));
    } finally {
      dispatch(SignupCheck());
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
            <Checkbox>
              <IntlMessages id="common.iAgreeTo" />
            </Checkbox>
            <StyledSignupLink>
              <IntlMessages id="common.termConditions" />
            </StyledSignupLink>
          </StyledSignupCheckBox>

          <div className="form-btn-field">
            <StyledSignUpBtn type="primary" htmlType="submit">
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
