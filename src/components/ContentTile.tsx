import React from 'react';
import { useDrag } from 'react-dnd';
import { 
  faFileText, 
  faImage, 
  faSquare, 
  faMinus, 
  faShareNodes, 
  faCode, 
  faArrowsUpDown 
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

interface ContentTileProps {
  blockType: string;
  label: string;
}

// Icon mapping for different block types
const getIconForBlockType = (blockType: string) => {
  const iconMap = {
    text: faFileText,
    image: faImage,
    button: faSquare,
    divider: faMinus,
    social: faShareNodes,
    html: faCode,
    spacer: faArrowsUpDown
  };
  return iconMap[blockType] || faFileText;
};

export const ContentTile: React.FC<ContentTileProps> = ({ blockType, label }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'BLOCK',
    item: { blockType },
    collect: (monitor) => ({ isDragging: monitor.isDragging() })
  }), [blockType]);

  const icon = getIconForBlockType(blockType);

  return (
    <div
      ref={drag as any}
      style={{
        border: '1px solid #333',
        backgroundColor: isDragging ? '#1f2937' : '#111',
        borderRadius: '6px',
        height: '60px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '4px',
        color: '#e5e7eb',
        cursor: 'grab',
        transition: 'all 0.15s ease',
        padding: '8px'
      }}
      onMouseEnter={(e) => { 
        e.currentTarget.style.borderColor = '#2563eb'; 
        e.currentTarget.style.backgroundColor = '#1a1a1b'; 
      }}
      onMouseLeave={(e) => { 
        e.currentTarget.style.borderColor = '#333'; 
        e.currentTarget.style.backgroundColor = '#111'; 
      }}
    >
      <FontAwesomeIcon icon={icon} size={20} />
      <span style={{ fontSize: '9px', fontWeight: 500, textAlign: 'center' }}>
        {label}
      </span>
    </div>
  );
};
