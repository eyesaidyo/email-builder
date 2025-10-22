import React, { useState } from 'react';
import { useDrag } from 'react-dnd';
import { ContentTile } from './ContentTile';
import { BodySettingsEditor } from './BodySettingsEditor';
import { blockRegistry } from '../lib/builder/registry';

interface MiddlePanelProps {
  selectedTab: 'content' | 'blocks' | 'body';
  selectedElement: any;
  onElementSelect: (element: any) => void;
  onDesignChange: (design: any, action?: string) => void;
  design: any;
}

export const MiddlePanel: React.FC<MiddlePanelProps> = ({
  selectedTab,
  selectedElement,
  onElementSelect,
  onDesignChange,
  design
}) => {
  const renderContentTab = () => {
    const supported = ['text', 'image', 'button', 'divider', 'social', 'html', 'spacer'];
    const blocks = supported
      .filter((t) => !!blockRegistry[t])
      .map((t) => blockRegistry[t]);

    return (
      <div style={{ padding: '16px', color: '#e5e7eb' }}>
        <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '16px', color: '#e5e7eb' }}>
          Content
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px' }}>
          {blocks.map((b) => (
            <ContentTile key={b.type} blockType={b.type} label={b.label} />
          ))}
        </div>
      </div>
    );
  };

  const renderBlocksTab = () => {
    const presets = [
      ['100%'],
      ['50%', '50%'],
      ['33.33%', '33.33%', '33.33%'],
      ['66.66%', '33.33%'],
      ['33.33%', '66.66%'],
      ['25%', '25%', '25%', '25%'],
      ['75%', '25%'],
      ['25%', '75%'],
      ['40%', '60%'],
      ['60%', '40%']
    ];

    const PresetButton = ({ cols }: { cols: string[] }) => {
      const [hover, setHover] = useState(false);
      const [{ isDragging }, drag] = useDrag(() => ({
        type: 'LAYOUT',
        item: { widths: cols },
        collect: (monitor) => ({ isDragging: monitor.isDragging() })
      }), [cols]);

      const prettyPercent = (w: string) => {
        const n = parseFloat(String(w));
        return Number.isNaN(n) ? String(w) : `${Math.round(n)}%`;
      };

      return (
        <button
          ref={drag as any}
          type="button"
          title={cols.join(' | ')}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onClick={() => addLayoutRow(cols)}
          style={{
            padding: 0,
            border: '1px solid #222',
            backgroundColor: '#0f0f10',
            borderRadius: '6px',
            cursor: 'grab',
            position: 'relative',
            overflow: 'hidden',
            opacity: isDragging ? 0.6 : 1
          }}
        >
          <div style={{ display: 'flex', width: '100%', height: '56px' }}>
            {cols.map((w, i) => (
              <div
                key={i}
                style={{
                  width: w,
                  borderRight: i < cols.length - 1 ? '1px solid #222' : 'none',
                  backgroundColor: hover ? '#1a1a1b' : '#111',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative'
                }}
              >
                {hover && (
                  <span style={{ color: '#e5e7eb', fontSize: '11px', fontWeight: 600 }}>
                    {prettyPercent(w)}
                  </span>
                )}
              </div>
            ))}
          </div>
        </button>
      );
    };

    return (
      <div style={{ padding: '16px', color: '#e5e7eb' }}>
        <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '16px', color: '#e5e7eb' }}>
          Layouts
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px' }}>
          {presets.map((cols, idx) => (
            <PresetButton key={idx} cols={cols} />
          ))}
        </div>
      </div>
    );
  };

  const renderBodyTab = () => {
    return (
      <div style={{ padding: '16px', color: '#e5e7eb' }}>
        <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '16px', color: '#e5e7eb' }}>
          Email Settings
        </h3>
        <BodySettingsEditor design={design} onUpdate={onDesignChange} />
      </div>
    );
  };

  const addLayoutRow = (widths: string[]) => {
    const newDesign = { ...design };
    const newRow = {
      id: `row_${Date.now()}`,
      columns: widths.map((w) => ({ id: `col_${Date.now()}_${Math.random().toString(36).slice(2,7)}`, width: w, blocks: [], style: {} })),
      style: {}
    };

    if (!newDesign.sections || newDesign.sections.length === 0) newDesign.sections = [{ id: `section_${Date.now()}`, rows: [newRow], style: {} }];
    else newDesign.sections[0].rows.push(newRow);

    onDesignChange(newDesign, `Add layout ${widths.join('+')}`);
  };

  return (
    <div style={{
      width: '280px',
      backgroundColor: '#0b0b0c',
      borderRight: '1px solid #222',
      borderLeft: '1px solid #222',
      overflowY: 'auto',
      height: '100%'
    }}>
      {selectedTab === 'content' && renderContentTab()}
      {selectedTab === 'blocks' && renderBlocksTab()}
      {selectedTab === 'body' && renderBodyTab()}
    </div>
  );
};
