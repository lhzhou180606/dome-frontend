import React from "react";

export type StatusColor =
  | "gray"
  | "blue"
  | "green"
  | "yellow"
  | "orange"
  | "red"
  | "purple"
  | "pink";

export type StatusProps = {
  text: string;
  color?: StatusColor;
  className?: string;
  onClick?: () => void;
};

const colorMap: Record<
  StatusColor,
  { background: string; text: string; dot: string }
> = {
  gray: { background: "#f3f5f9", text: "#50576a", dot: "#50576a" },
  blue: { background: "#eef4ff", text: "#2f5fff", dot: "#2f5fff" },
  green: { background: "#e8f8e8", text: "#2e8a2e", dot: "#2e8a2e" },
  yellow: { background: "#fff8e8", text: "#b86e00", dot: "#b86e00" },
  orange: { background: "#fff4e8", text: "#cc5a00", dot: "#cc5a00" },
  red: { background: "#ffeaea", text: "#e02e2e", dot: "#e02e2e" },
  purple: { background: "#eee8ff", text: "#6e59c7", dot: "#6e59c7" },
  pink: { background: "#ffe8f2", text: "#cc2478", dot: "#cc2478" },
};

const statusStyle: React.CSSProperties = {
  alignItems: "center",
  display: "inline-flex",
  fontSize: "13px",
  fontWeight: 400,
  gap: "4px",
  height: "24px",
  margin: 0,
  overflow: "hidden",
  padding: "0 10px 0 6px",
  borderRadius: "999px",
  cursor: "pointer",
};

const dotStyle: React.CSSProperties = {
  width: "6px",
  height: "6px",
  borderRadius: "50%",
  flexShrink: 0,
};

export const Status: React.FC<StatusProps> = ({
  text,
  color = "gray",
  className,
  onClick,
}) => {
  const colors = colorMap[color];

  return (
    <h3
      className={className}
      style={{
        ...statusStyle,
        background: colors.background,
        color: colors.text,
      }}
      onClick={onClick}
    >
      <span style={{ ...dotStyle, backgroundColor: colors.dot }} />
      <span
        style={{
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </span>
    </h3>
  );
};

export default Status;
