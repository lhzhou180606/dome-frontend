import { type ReactNode } from "react";

export type TitleColor = "primary" | "secondary" | "tertiary";

export type TitleProps = {
  level: 1 | 2 | 3;
  title: ReactNode;
  color?: TitleColor;
  adornment?: ReactNode;
  className?: string;
};

const colorMap: Record<TitleColor, string> = {
  primary: "#1f2432",
  secondary: "#50576a",
  tertiary: "#737b8f",
};

const h1Style: React.CSSProperties = {
  fontSize: "24px",
  fontWeight: 600,
  margin: 0,
  marginBottom: "16px",
};

const h2WrapperStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
  marginBottom: "16px",
};

const h2Style: React.CSSProperties = {
  fontSize: "16px",
  fontWeight: 600,
  margin: 0,
};

const h3Style: React.CSSProperties = {
  fontSize: "18px",
  fontWeight: 600,
  margin: 0,
};

export const Title = ({
  level,
  title,
  color = "primary",
  adornment,
  className,
}: TitleProps) => {
  const textColor = colorMap[color];

  switch (level) {
    case 1:
      return (
        <h1 className={className} style={{ ...h1Style, color: textColor }}>
          {title}
        </h1>
      );
    case 2:
      return (
        <div className={className} style={h2WrapperStyle}>
          <h2 style={{ ...h2Style, color: textColor }}>{title}</h2>
          {adornment}
        </div>
      );
    case 3:
      return (
        <h3 className={className} style={{ ...h3Style, color: textColor }}>
          {title}
        </h3>
      );
    default:
      return null;
  }
};

export default Title;
