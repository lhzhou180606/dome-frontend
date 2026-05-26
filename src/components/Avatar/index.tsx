import React from 'react';

export interface AvatarProps {
  src?: string;
  alt?: string;
  size?: number;
  fallback?: string;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = '',
  size = 32,
  fallback,
  color,
  className = '',
  style,
}) => {
  const avatarStyle: React.CSSProperties = {
    width: size,
    height: size,
    borderRadius: '50%',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: size * 0.4,
    fontWeight: 500,
    background: color || '#d4edcc',
    color: '#4d8c3a',
    overflow: 'hidden',
    ...style,
  };

  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        style={{ ...avatarStyle, objectFit: 'cover' }}
      />
    );
  }

  return (
    <div className={className} style={avatarStyle}>
      {fallback || '?'}
    </div>
  );
};

export default Avatar;
