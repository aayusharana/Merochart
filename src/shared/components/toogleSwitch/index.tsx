import { Switch } from "antd";
import React from "react";

interface ToggleSwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  checkedChildren?: React.ReactNode;
  unCheckedChildren?: React.ReactNode;
  autoFocus?: boolean;
  loading?: boolean;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  checked,
  defaultChecked = false,
  onChange = () => {},
  disabled = false,
  className = "",
  style = {},
  checkedChildren = "On",
  unCheckedChildren = "Off",
  autoFocus = false,
  loading = false
}) => {
  return (
    <Switch
      checked={checked}
      defaultChecked={defaultChecked}
      onChange={onChange}
      disabled={disabled}
      className={className}
      style={style}
      checkedChildren={checkedChildren}
      unCheckedChildren={unCheckedChildren}
      autoFocus={autoFocus}
      loading={loading}
    />
  );
};

export default ToggleSwitch;
