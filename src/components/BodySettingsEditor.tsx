import React from 'react';

interface BodySettingsEditorProps {
  design: any;
  onUpdate: (design: any, action?: string) => void;
}

export const BodySettingsEditor: React.FC<BodySettingsEditorProps> = ({ design, onUpdate }) => {
  const updateGlobalProperty = (property: string, value: any) => {
    const newDesign = { ...design };
    if (property.startsWith('globalStyle.')) {
      newDesign.globalStyle = { ...newDesign.globalStyle, [property.replace('globalStyle.', '')]: value };
    } else {
      newDesign[property] = value;
    }
    onUpdate(newDesign, `Update ${property}`);
  };

  return (
    <div>
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', marginBottom: '4px', color: '#e5e7eb' }}>
          Subject Line
        </label>
        <input
          type="text"
          value={design.subject || ''}
          onChange={(e) => updateGlobalProperty('subject', e.target.value)}
          placeholder="Email subject line"
          style={{ width: '100%', padding: '6px 8px', border: '1px solid #333', backgroundColor: '#111', color: '#e5e7eb', borderRadius: '4px', fontSize: '12px' }}
        />
      </div>
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', marginBottom: '4px', color: '#e5e7eb' }}>
          Preheader Text
        </label>
        <input
          type="text"
          value={design.preheader || ''}
          onChange={(e) => updateGlobalProperty('preheader', e.target.value)}
          placeholder="Preview text that appears after subject"
          style={{ width: '100%', padding: '6px 8px', border: '1px solid #333', backgroundColor: '#111', color: '#e5e7eb', borderRadius: '4px', fontSize: '12px' }}
        />
      </div>
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', marginBottom: '4px', color: '#e5e7eb' }}>
          Content Width
        </label>
        <input
          type="text"
          value={design.globalStyle?.contentWidth || '600px'}
          onChange={(e) => updateGlobalProperty('globalStyle.contentWidth', e.target.value)}
          placeholder="600px"
          style={{ width: '100%', padding: '6px 8px', border: '1px solid #333', backgroundColor: '#111', color: '#e5e7eb', borderRadius: '4px', fontSize: '12px' }}
        />
      </div>
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', marginBottom: '4px', color: '#e5e7eb' }}>
          Background Color
        </label>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <input
            type="color"
            value={design.globalStyle?.backgroundColor || '#ffffff'}
            onChange={(e) => updateGlobalProperty('globalStyle.backgroundColor', e.target.value)}
            style={{ width: '32px', height: '24px', border: '1px solid #333', borderRadius: '4px', cursor: 'pointer', backgroundColor: '#111' }}
          />
          <input
            type="text"
            value={design.globalStyle?.backgroundColor || '#ffffff'}
            onChange={(e) => updateGlobalProperty('globalStyle.backgroundColor', e.target.value)}
            placeholder="#ffffff"
            style={{ flex: 1, padding: '4px 6px', border: '1px solid #333', backgroundColor: '#111', color: '#e5e7eb', borderRadius: '4px', fontSize: '11px' }}
          />
        </div>
      </div>
    </div>
  );
};

