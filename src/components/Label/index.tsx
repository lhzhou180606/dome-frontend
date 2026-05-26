import React from "react";

export type LabelVariant = "default" | "small";

export type LabelProps = {
  children?: React.ReactNode;
  variant?: LabelVariant;
  className?: string;
};

const variantStyles: Record<LabelVariant, React.CSSProperties> = {
  default: {
    fontSize: "11px",
    fontWeight: 600,
  },
  small: {
    fontSize: "9px",
    fontWeight: 600,
  },
};

const labelStyle: React.CSSProperties = {
  color: "#737b8f",
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
};

export const Label: React.FC<LabelProps> = ({
  children,
  variant = "default",
  className,
}) => {
  return (
    <div
      className={className}
      style={{ ...labelStyle, ...variantStyles[variant] }}
    >
      {children}
    </div>
  );
};

export default Label;
