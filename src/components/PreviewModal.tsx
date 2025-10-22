import React from 'react';
import { serializeToHtml } from '../lib/email/serializeToHtml';

interface PreviewModalProps {
  design: any;
  previewMode: 'desktop' | 'mobile';
  onClose: () => void;
  onPreviewModeChange: (mode: 'desktop' | 'mobile') => void;
}

export const PreviewModal: React.FC<PreviewModalProps> = ({ 
  design, 
  previewMode, 
  onClose, 
  onPreviewModeChange 
}) => {
  const html = serializeToHtml(design);
  
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        padding: '20px',
        maxWidth: '90vw',
        maxHeight: '90vh',
        overflow: 'auto'
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '20px'
        }}>
          <h3>Email Preview</h3>
          <div>
            <button 
              onClick={() => onPreviewModeChange('desktop')}
              style={{
                padding: '8px 16px',
                marginRight: '8px',
                backgroundColor: previewMode === 'desktop' ? '#007bff' : '#e9ecef',
                color: previewMode === 'desktop' ? 'white' : 'black',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Desktop
            </button>
            <button 
              onClick={() => onPreviewModeChange('mobile')}
              style={{
                padding: '8px 16px',
                marginRight: '16px',
                backgroundColor: previewMode === 'mobile' ? '#007bff' : '#e9ecef',
                color: previewMode === 'mobile' ? 'white' : 'black',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Mobile
            </button>
            <button 
              onClick={onClose}
              style={{
                padding: '8px 16px',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Close
            </button>
          </div>
        </div>
        
        <div style={{
          border: '1px solid #ddd',
          borderRadius: '4px',
          overflow: 'hidden',
          maxWidth: previewMode === 'mobile' ? '375px' : '100%',
          margin: '0 auto'
        }}>
          <iframe
            srcDoc={html}
            style={{
              width: '100%',
              height: '600px',
              border: 'none'
            }}
            title="Email Preview"
          />
        </div>
      </div>
    </div>
  );
};

