import { useState } from "react";
import { Form, Col, Input, Button, Select, message } from "antd";
import AppRowContainer from "@crema/components/AppRowContainer";
import { useDropzone } from "react-dropzone";
import {
  StyledInfoUpload,
  StyledInfoUploadAvatar,
  StyledInfoUploadBtnView,
  StyledInfoUploadContent,
} from "./index.styled";
import { StyledUserProfileGroupBtn } from "../index.styled";
import { useDispatch, useSelector } from "react-redux";
import jwtAxios from "@crema/services/auth/jwt-auth";
import { setUserData } from "../../../../store/authSlice";
// import { setUserData } from "../../../../Redux/authSlice";

const PersonalInfo = () => {
  // const { user } = useAuthUser();
  const dispatch = useDispatch();
  const { user } = useSelector((state: any) => state.auth);
  const { accessToken } = useSelector((state: any) => state.auth);

  const [userImage, setUserImage] = useState("/assets/images/placeholder.jpg");

  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      "image/png": [".png"],
      "image/jpeg": [".jpg", ".jpeg"],
    },
    onDrop: (acceptedFiles) => {
      setUserImage(URL.createObjectURL(acceptedFiles[0]));
    },
  });

  const onReset = () => {
    setUserImage("/assets/images/placeholder.jpg");
  };

  const onFinish = async (value: any) => {
    const { first_name, last_name, email, gender, phone } = value;
    try {
      const data = await jwtAxios.put(
        "api/auth/user/",
        {
          first_name,
          last_name,
          email,
          phone,
          gender,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          withCredentials: true,
        }
      );

      const user = data.data;

      if (data.status === 200) {
        dispatch(setUserData(user));
        message.success("Profile updated successfully!");
      } else {
        message.error("Failed to update profile.");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      message.error("Error updating profile. Please try again.");
    }
  };

  return (
    <Form
      onFinish={(value) => onFinish(value)}
      initialValues={{
        ...user,
        userImage: user?.photoURL
          ? user?.photoURL
          : "/assets/images/placeholder.jpg",
      }}
    >
      <StyledInfoUpload>
        <StyledInfoUploadAvatar src={userImage} />

        <StyledInfoUploadContent>
          <StyledInfoUploadBtnView>
            <div {...getRootProps({ className: "dropzone" })}>
              <input {...getInputProps()} />
              <label htmlFor="icon-button-file">
                <Button type="primary">Upload</Button>
              </label>
            </div>
            <Button onClick={onReset}>Reset</Button>
          </StyledInfoUploadBtnView>
          <p>Allowed JPG, GIF or PNG. Max size of 800kB</p>
        </StyledInfoUploadContent>
      </StyledInfoUpload>
      <AppRowContainer gutter={16}>
        <Col xs={24} md={12}>
          <Form.Item
            name="first_name"
            rules={[
              { required: true, message: "Please input your Full Name!" },
            ]}
          >
            <Input placeholder="Full Name" />
          </Form.Item>
        </Col>
        <Col xs={24} md={12}>
          <Form.Item
            name="last_name"
            rules={[
              { required: true, message: "Please input your Full Name!" },
            ]}
          >
            <Input placeholder="Full Name" />
          </Form.Item>
        </Col>
        <Col xs={24} md={12}>
          <Form.Item
            name="email"
            rules={[
              { required: true, message: "Please input your e-mail address!" },
            ]}
          >
            <Input type="text" placeholder="E-mail" />
          </Form.Item>
        </Col>
        <Col xs={24} md={12}>
          <Form.Item
            name="phone"
            rules={[{ required: true, message: "Please input your number!" }]}
          >
            <Input type="text" placeholder="Phone" />
          </Form.Item>
        </Col>

        <Col xs={24} md={12}>
          <Form.Item
            name="gender"
            rules={[{ required: true, message: "Please select your gender!" }]}
          >
            <Select placeholder="Select Gender">
              <Select.Option value="MALE">MALE</Select.Option>
              <Select.Option value="FEMALE">FEMALE</Select.Option>
            </Select>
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
    </Form>
  );
};

export default PersonalInfo;
