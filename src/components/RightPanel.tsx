import React from 'react';
import { 
  faFileText, 
  faCubes, 
  faFileAlt 
} from '@danieloi/pro-solid-svg-icons';

// Helper function to render FontAwesome icons
const FontAwesomeIcon = ({ icon, size = 16, ...props }) => {
  const [width, height, , , pathData] = icon.icon;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${width} ${height}`}
      fill="currentColor"
      {...props}
    >
      <path d={pathData} />
    </svg>
  );
};

interface RightPanelProps {
  selectedTab: 'content' | 'blocks' | 'body';
  onTabChange: (tab: 'content' | 'blocks' | 'body') => void;
  selectedElement: any;
  design: any;
  onDesignChange: (design: any, action?: string) => void;
  onElementSelect: (element: any) => void;
}

export const RightPanel: React.FC<RightPanelProps> = ({
  selectedTab,
  onTabChange,
  selectedElement,
  design,
  onDesignChange,
  onElementSelect
}) => {
  const tabs = [
    { id: 'content', label: 'Content', icon: faFileText },
    { id: 'blocks', label: 'Blocks', icon: faCubes },
    { id: 'body', label: 'Body', icon: faFileAlt },
  ];

  return (
    <div style={{
      width: '64px',
      backgroundColor: '#0b0b0c',
      color: '#e5e7eb',
      borderLeft: '1px solid #222',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'stretch'
    }}>
      {tabs.map(tab => (
        <button
          key={tab.id}
          type="button"
          title={tab.label}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onTabChange(tab.id as 'content' | 'blocks' | 'body');
          }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            padding: '10px 6px',
            height: '64px',
            border: 'none',
            borderBottom: '1px solid #222',
            backgroundColor: selectedTab === tab.id ? '#2563eb' : 'transparent',
            color: selectedTab === tab.id ? '#fff' : '#9ca3af',
            cursor: 'pointer'
          }}
        >
          <FontAwesomeIcon icon={tab.icon} size={18} />
          <span style={{ fontSize: '10px', fontWeight: 600 }}>{tab.label}</span>
        </button>
      ))}

      {/* Spacer to push items to top if needed */}
      <div style={{ flex: 1 }} />
    </div>
  );
};
