import React from 'react';

export type TagVariant = 'default' | 'blue' | 'green' | 'red' | 'purple';

export interface TagProps {
  children: React.ReactNode;
  variant?: TagVariant;
  closable?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onClose?: () => void;
}

const variantStyles: Record<TagVariant, React.CSSProperties> = {
  default: {
    background: '#f8f9fc',
    borderColor: '#e0e5ef',
    color: '#50576a',
  },
  blue: {
    background: '#eef4ff',
    borderColor: '#bdd2ff',
    color: '#2f5fff',
  },
  green: {
    background: '#e8f8e8',
    borderColor: '#b8e8b8',
    color: '#2e8a2e',
  },
  red: {
    background: '#ffeaea',
    borderColor: '#ffcfcf',
    color: '#e02e2e',
  },
  purple: {
    background: '#eee8ff',
    borderColor: '#ddd0ff',
    color: '#6e59c7',
  },
};

export const Tag: React.FC<TagProps> = ({
  children,
  variant = 'default',
  closable = false,
  className = '',
  style,
  onClose,
}) => {
  const tagStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    padding: '2px 10px',
    borderRadius: '999px',
    border: '1px solid',
    fontSize: '13px',
    ...variantStyles[variant],
    ...style,
  };

  return (
    <span className={className} style={tagStyle}>
      {children}
      {closable && (
        <span
          onClick={onClose}
          style={{ cursor: 'pointer', marginLeft: '4px', opacity: 0.6 }}
        >
          ×
        </span>
      )}
    </span>
  );
};

export default Tag;
