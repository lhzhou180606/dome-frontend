import React from "react";

export type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
  disabled?: boolean;
  className?: string;
};

const wrapperStyle: React.CSSProperties = {
  alignItems: "center",
  display: "flex",
  gap: "8px",
  width: "100%",
};

const inputContainerStyle: React.CSSProperties = {
  alignItems: "center",
  backgroundColor: "#f8f9fc",
  border: "1px solid #e0e5ef",
  borderRadius: "8px",
  boxSizing: "border-box",
  display: "flex",
  flex: 1,
  gap: "4px",
  height: "32px",
  padding: "0 8px",
};

const inputStyle: React.CSSProperties = {
  background: "transparent",
  border: "none",
  color: "#1f2432",
  flex: 1,
  fontSize: "14px",
  fontWeight: 400,
  outline: "none",
  width: "100%",
};

const iconStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "center",
  color: "#737b8f",
};

export const SearchInput: React.FC<SearchInputProps> = ({
  value,
  onChange,
  placeholder = "搜索...",
  autoFocus,
  disabled,
  className,
}) => {
  const [isFocused, setIsFocused] = React.useState(false);

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <div className={className} style={wrapperStyle}>
      <div
        style={{
          ...inputContainerStyle,
          borderColor: isFocused ? "#2f5fff" : "#e0e5ef",
        }}
      >
        <div style={iconStyle}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </div>
        <input
          type="text"
          value={value}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          autoFocus={autoFocus}
          disabled={disabled}
          style={{
            ...inputStyle,
            color: disabled ? "#737b8f" : "#1f2432",
          }}
        />
      </div>
    </div>
  );
};

export default SearchInput;
