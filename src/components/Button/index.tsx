import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary';
export type ButtonSize = 'small' | 'medium' | 'large';
export type ButtonAccent = 'default' | 'blue' | 'danger';

export interface ButtonProps {
  children?: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  accent?: ButtonAccent;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
}

const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
  small: {
    height: '24px',
    padding: '0 8px',
    fontSize: '12px',
  },
  medium: {
    height: '32px',
    padding: '0 12px',
    fontSize: '14px',
  },
  large: {
    height: '40px',
    padding: '0 16px',
    fontSize: '16px',
  },
};

const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    background: '#f2f4f8',
    border: '1px solid #d8dfe9',
    color: '#50576a',
  },
  secondary: {
    background: 'transparent',
    border: '1px solid #d8dfe9',
    color: '#50576a',
  },
  tertiary: {
    background: 'transparent',
    border: 'none',
    color: '#737b8f',
  },
};

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'medium',
  accent = 'default',
  disabled = false,
  fullWidth = false,
  className = '',
  style,
  onClick,
  type = 'button',
}) => {
  const getAccentColor = () => {
    switch (accent) {
      case 'blue':
        return '#2f5fff';
      case 'danger':
        return '#e02e2e';
      default:
        return undefined;
    }
  };

  const accentColor = getAccentColor();
  
  const baseStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '4px',
    borderRadius: '8px',
    fontWeight: 500,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    transition: 'all 0.2s ease',
    width: fullWidth ? '100%' : 'auto',
    ...sizeStyles[size],
    ...variantStyles[variant],
    ...(accentColor && variant === 'primary' ? { background: accentColor, color: '#fff', borderColor: accentColor } : {}),
    ...(accentColor && variant === 'secondary' ? { borderColor: accentColor, color: accentColor } : {}),
    ...(accentColor && variant === 'tertiary' ? { color: accentColor } : {}),
    ...style,
  };

  return (
    <button
      type={type}
      className={className}
      style={baseStyle}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
