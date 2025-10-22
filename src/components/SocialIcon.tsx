import React from 'react';

interface SocialIconProps {
  platform: string;
  size: string;
}

export const SocialIcon: React.FC<SocialIconProps> = ({ platform, size }) => {
  const icons: Record<string, string> = {
    facebook: '📘',
    twitter: '🐦',
    instagram: '📷',
    linkedin: '💼',
    youtube: '📺'
  };
  
  return (
    <span
      style={{
        fontSize: size,
        display: 'inline-block',
        width: size,
        height: size,
        textAlign: 'center',
        lineHeight: size
      }}
    >
      {icons[platform] || '🔗'}
    </span>
  );
};

