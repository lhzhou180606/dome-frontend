import React from 'react';

export interface CardProps {
  children: React.ReactNode;
  fullWidth?: boolean;
  rounded?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const Card: React.FC<CardProps> = ({
  children,
  fullWidth = false,
  rounded = false,
  className = '',
  style,
}) => {
  const cardStyle: React.CSSProperties = {
    border: '1px solid #e7ebf3',
    borderRadius: rounded ? '12px' : '8px',
    color: '#50576a',
    overflow: 'hidden',
    width: fullWidth ? '100%' : 'auto',
    background: '#fff',
    padding: '16px',
    ...style,
  };

  return (
    <div className={className} style={cardStyle}>
      {children}
    </div>
  );
};

export default Card;
