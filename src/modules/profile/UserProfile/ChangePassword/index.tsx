import { Button, Col, Form, Input, message } from "antd";
import AppRowContainer from "@crema/components/AppRowContainer";
import IntlMessages from "@crema/helpers/IntlMessages";
import {
  StyledUserProfileForm,
  StyledUserProfileFormTitle,
  StyledUserProfileGroupBtn,
} from "../index.styled";
import jwtAxios from "@crema/services/auth/jwt-auth";
import { useSelector } from "react-redux";

const ChangePassword = () => {
  const { accessToken } = useSelector((state: any) => state.auth);
  const [form] = Form.useForm();

  const onFinish = async (values: any) => {
    const { new_password1, new_password2 } = values;
    console.log({ new_password1, new_password2 });
    try {
      const response = await jwtAxios.post(
        "api/auth/password/change/",
        {
          new_password1,
          new_password2,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          withCredentials: true,
        }
      );
      console.log("API RESPONSE", response);
      if (response.status === 200) {
        message.success("Password changed successfully!");
        form.resetFields();
      } else {
        message.error("Failed to change password.");
      }
    } catch (error: any) {
      console.error("Error updating password:", error);
      message.error(error.response.data.new_password2[0]);
      console.log("Error updating password:", error.response.data);
    }
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <StyledUserProfileForm
      form={form}
      initialValues={{ remember: true }}
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
    >
      <StyledUserProfileFormTitle>
        <IntlMessages id="userProfile.changePassword" />
      </StyledUserProfileFormTitle>
      <AppRowContainer gutter={16}>
        <Col xs={24} md={12}>
          <Form.Item
            name="new_password1"
            rules={[
              { required: true, message: "Please input your New Password!" },
            ]}
          >
            <Input.Password placeholder="Enter new password" />
          </Form.Item>
        </Col>
        <Col xs={24} md={12}>
          <Form.Item
            name="new_password2"
            rules={[
              {
                required: true,
                message: "Please input Your Confirm Password!",
              },
              ({ getFieldValue }) => ({
                validator(rule, value) {
                  if (!value || getFieldValue("new_password1") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(
                    "The Confirm Password that you entered do not match!"
                  );
                },
              }),
            ]}
          >
            <Input.Password placeholder="Confirm new password" />
          </Form.Item>
        </Col>
        <Col xs={24} md={24}>
          <StyledUserProfileGroupBtn
            shouldUpdate
            className="user-profile-group-btn"
          >
            <Button type="primary" htmlType="submit">
              Save Changes
            </Button>
            <Button>Cancel</Button>
          </StyledUserProfileGroupBtn>
        </Col>
      </AppRowContainer>
    </StyledUserProfileForm>
  );
};

export default ChangePassword;
