import React from "react";
import { Progress } from "antd";
// import "./styles.module.css";

interface ProgressBarProps {
  percent: number;
  strokeWidth?: number;
  strokeColor?: string;
  trailColor?: string;
  status?: "active" | "exception" | "normal" | "success";
  size?: number | [number | string, number] | { width?: number; height?: number };
  percentPosition?: "start" | "center" | "end";
  showInfo?: boolean;
  label?: string;
  animation?: boolean;
  tooltip?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  percent,
  strokeWidth = 6,
  strokeColor = "#1890ff",
  trailColor = "#f5f5f5",
  status = "normal",
  size = 20, // Default size as number for compatibility
  percentPosition = "center",
  showInfo = true,
  label,
  animation = true,
  tooltip = "",
}) => {
  return (
    <div
      className="progress-bar-container"
      title={tooltip}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems:
          percentPosition === "start"
            ? "flex-start"
            : percentPosition === "end"
            ? "flex-end"
            : "center",
      }}
    >
      {label && <div className="progress-label">{label}</div>}
      <Progress
        percent={percent}
        strokeWidth={strokeWidth}
        strokeColor={strokeColor}
        trailColor={trailColor}
        status={status}
        size={size}
        showInfo={showInfo}
        style={animation ? { transition: "width 0.5s ease" } : {}}
      />
    </div>
  );
};

export default ProgressBar;
