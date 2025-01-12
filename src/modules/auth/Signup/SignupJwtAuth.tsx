import { Checkbox, Form, Input } from 'antd';
import IntlMessages from '@crema/helpers/IntlMessages';
import { useIntl } from 'react-intl';
import { useAuthMethod } from '@crema/hooks/AuthHooks';
import {
  StyledSignLinkTag,
  StyledSignUp,
  StyledSignUpBtn,
  StyledSignupCheckBox,
  StyledSignUpContent,
  StyledSignUpForm,
  StyledSignupLink,
  StyledSignUpTestGrey,
} from './index.styled';
import { SignUpProps } from '@crema/services/auth/firebase/FirebaseAuthProvider';

const SignupJwtAuth = () => {
  const { messages } = useIntl();
  const { signUpUser } = useAuthMethod();

  const onFinishFailed = (errorInfo:any) => {
    console.log('Failed:', errorInfo);
  };

  return (
    <StyledSignUp>
      <StyledSignUpContent>
        <StyledSignUpForm
          name="basic"
          initialValues={{ remember: true }}
          onFinish={(values)=> signUpUser(values as SignUpProps)} 
          onFinishFailed={onFinishFailed}
        >
          <Form.Item
            name="first_name"
            className="form-field"
            rules={[{ required: true, message: 'Please input your Name!' }]}
          >
            <Input placeholder={'first name' as string} />
          </Form.Item>
          <Form.Item
            name="last_name"
            className="form-field"
            rules={[{ required: true, message: 'Please input your Name!' }]}
          >
            <Input placeholder={"last name" as string} />
          </Form.Item>

          <Form.Item
            name="email"
            className="form-field"
            rules={[{ required: true, message: 'Please input your Email!' }]}
          >
            <Input placeholder={messages['common.email'] as string} />
          </Form.Item>

          <Form.Item
            name="password1"
            className="form-field"
            rules={[{ required: true, message: 'Please input your Password!' }]}
          >
            <Input.Password placeholder={messages['common.password'] as string} />
          </Form.Item>
          <Form.Item
            name="password2"
            className="form-field"
            rules={[
              {
                required: true,
                message: 'Please input your Retype Password!',
              },
            ]}
          >
            <Input.Password placeholder={messages['common.retypePassword'] as string} />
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
              <IntlMessages id="common.signup" />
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
