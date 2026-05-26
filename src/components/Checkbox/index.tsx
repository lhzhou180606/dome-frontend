import React from "react";

export type CheckboxProps = {
  checked: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
};

const checkboxStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  cursor: "pointer",
};

const inputStyle: React.CSSProperties = {
  width: "16px",
  height: "16px",
  cursor: "pointer",
  margin: 0,
};

const labelStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: "16px",
  height: "16px",
  border: "1px solid #d8dfe9",
  borderRadius: "4px",
  marginLeft: "8px",
  backgroundColor: "#fff",
  transition: "all 0.2s ease",
};

const checkedLabelStyle: React.CSSProperties = {
  ...labelStyle,
  backgroundColor: "#2f5fff",
  borderColor: "#2f5fff",
};

export const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onChange,
  disabled = false,
  className,
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(event.target.checked);
    }
  };

  return (
    <label
      className={className}
      style={{
        ...checkboxStyle,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={handleChange}
        disabled={disabled}
        style={inputStyle}
      />
      <span style={checked ? checkedLabelStyle : labelStyle}>
        {checked && (
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            strokeWidth="3"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </span>
    </label>
  );
};

export default Checkbox;
