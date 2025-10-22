import React from 'react';
import { 
  faDesktop, 
  faMobileAlt, 
  faEye 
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

interface TopbarProps {
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onPreview: () => void;
  onExport: () => void;
  onImport: (design: any) => void;
  previewMode: 'desktop' | 'mobile';
  onPreviewModeChange: (mode: 'desktop' | 'mobile') => void;
}

export const Topbar: React.FC<TopbarProps> = ({
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  onPreview,
  onExport,
  onImport,
  previewMode,
  onPreviewModeChange
}) => {
  const buttonStyle = {
    padding: '8px 12px',
    margin: '0 4px',
    border: '1px solid #333',
    borderRadius: '6px',
    backgroundColor: '#111',
    cursor: 'pointer',
    fontSize: '14px',
    color: '#e5e7eb',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px'
  };
  
  const disabledButtonStyle = {
    ...buttonStyle,
    opacity: 0.5,
    cursor: 'not-allowed'
  };
  
  const activeButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#2563eb',
    color: '#ffffff',
    borderColor: '#2563eb'
  };
  
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '12px 16px',
      backgroundColor: '#0f0f10',
      color: '#e5e7eb',
      borderBottom: '1px solid #222',
      boxShadow: '0 1px 3px rgba(0,0,0,0.4)'
    }}>
      {/* Left Section - History Controls */}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onUndo();
          }}
          disabled={!canUndo}
          style={canUndo ? buttonStyle : disabledButtonStyle}
          title="Undo"
          aria-label="Undo"
        >
          ↶
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onRedo();
          }}
          disabled={!canRedo}
          style={canRedo ? buttonStyle : disabledButtonStyle}
          title="Redo"
          aria-label="Redo"
        >
          ↷
        </button>
      </div>
      
      {/* Center Section - Preview Mode Toggle */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '14px', color: '#9ca3af' }}>Preview:</span>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onPreviewModeChange('desktop');
          }}
          style={previewMode === 'desktop' ? activeButtonStyle : buttonStyle}
          title="Desktop preview"
          aria-label="Desktop preview"
        >
          <FontAwesomeIcon icon={faDesktop} size={16} />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onPreviewModeChange('mobile');
          }}
          style={previewMode === 'mobile' ? activeButtonStyle : buttonStyle}
          title="Mobile preview"
          aria-label="Mobile preview"
        >
          <FontAwesomeIcon icon={faMobileAlt} size={16} />
        </button>
      </div>
      
      {/* Right Section - Preview */}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onPreview();
          }}
          style={buttonStyle}
          title="Open preview"
          aria-label="Open preview"
        >
          <FontAwesomeIcon icon={faEye} size={18} />
        </button>
      </div>
    </div>
  );
};