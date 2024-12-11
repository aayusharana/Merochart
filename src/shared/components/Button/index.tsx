import { StyledButton } from "./index.styled";

interface buttonProps {
  label?: string;
  type?: any;
  shape?: "default" | "circle" | "round";
  icon?: React.ReactNode;
  iconPosition?: "start" | "end";
  loading?:
    | boolean
    | {
        delay?: number;
      };
  disabled?: boolean;
  variant?: any;
  ghost?: boolean;
  danger?: boolean;
  block?: boolean;
  className?: string;
  htmlType?: "submit" | "reset" | "button";
  size?: "small" | "middle" | "large";
  color?: "default" | "primary" | "danger" | "success";
  onClick?: (event: React.MouseEvent<HTMLElement, MouseEvent>) => void;
}

const Buttons = (props: buttonProps) => {
  const {
    label,
    onClick,
    type = "",
    htmlType = "button",
    color = "default",
    className,
    ...restProps
  } = props;

  return (
    <StyledButton
      onClick={onClick}
      htmlType={htmlType}
      className={className}
      type={type}
      color={color}
       {...restProps}
    >
      {label}
    </StyledButton>
  );
};
export default Buttons;
