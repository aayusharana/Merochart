import { Link } from "react-router-dom";
import { Form, Input } from "antd";
import { useIntl } from "react-intl";

import IntlMessages from "@crema/helpers/IntlMessages";
import jwtAxios from "@crema/services/auth/jwt-auth";
import {
  StyledForgotForm,
  StyledForgotContent,
  StyledForgotPara,
  StyledFormFooter,
  StyledForgotBtn,
} from "./index.styled";
import jwtAxios from "@crema/services/auth/jwt-auth";


const onFinish = async ({ email }: any) => {
  try {
    const { data } = await jwtAxios.post("api/auth/password/reset/", {
      email,
    });
  } catch (error) {
    console.error("Error sending password reset email:", error);
  }
};

const onFinishFailed = (errorInfo: any) => {
  // console.log("Failed:", errorInfo);
};

const ForgetPasswordJwtAuth = () => {
  const { messages } = useIntl();

  return (
    <StyledForgotContent>
      <StyledForgotPara>
        <IntlMessages id="common.forgetPasswordTextOne" />
        <span>
          <IntlMessages id="common.forgetPasswordTextTwo" />
        </span>
      </StyledForgotPara>

      <StyledForgotForm
        name="basic"
        initialValues={{ remember: true }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
      >
        <Form.Item
          name="email"
          className="form-field"
          rules={[
            { required: true, message: "Please input your Email Address!" },
          ]}
        >
          <Input placeholder={messages["common.emailAddress"] as string} />
        </Form.Item>

        <div className="form-field">
          <StyledForgotBtn type="primary" htmlType="submit">
            <IntlMessages id="common.sendNewPassword" />
          </StyledForgotBtn>
        </div>

        <StyledFormFooter>
          <IntlMessages id="common.alreadyHavePassword" />
          <Link to="/signin">
            <IntlMessages id="common.signIn" />
          </Link>
        </StyledFormFooter>
      </StyledForgotForm>
    </StyledForgotContent>
  );
};

export default ForgetPasswordJwtAuth;
