import React from 'react';

interface DragPreviewProps {
  item: any;
}

export const DragPreview: React.FC<DragPreviewProps> = ({ item }) => {
  if (item.widths) {
    return (
      <div style={{
        border: '2px dashed #10b981',
        background: 'rgba(16, 185, 129, 0.08)',
        borderRadius: '6px',
        marginBottom: '12px',
        padding: '8px',
        display: 'flex',
        gap: '4px'
      }}>
        {item.widths.map((width: string, i: number) => (
          <div key={i} style={{
            width: width,
            height: '40px',
            backgroundColor: 'rgba(16, 185, 129, 0.15)',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '11px',
            color: '#047857',
            fontWeight: 500
          }}>{width}</div>
        ))}
      </div>
    );
  } else if (item.blockType) {
    return (
      <div style={{
        border: '2px dashed #10b981',
        background: 'rgba(16, 185, 129, 0.08)',
        borderRadius: '6px',
        marginBottom: '12px',
        padding: '16px',
        textAlign: 'center',
        color: '#047857',
        fontSize: '14px',
        fontWeight: 500
      }}>
        {item.blockType} block will be added here
      </div>
    );
  }
  return null;
};

