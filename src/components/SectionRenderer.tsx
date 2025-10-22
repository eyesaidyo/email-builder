import React from 'react';
import { DraggableRow } from './DraggableRow';
import { ColumnDropZone } from './ColumnDropZone';
import { BlockRenderer } from './BlockRenderer';

interface SectionRendererProps {
  section: any;
  sectionIndex: number;
  isFirstRow: boolean;
  highlightedRowId: string | null;
  hoveredRowId: string | null;
  hoveredContentRowId: string | null;
  setHoveredRowId: (id: string | null) => void;
  setHoveredContentRowId: (id: string | null) => void;
  selectedElement: any;
  onElementSelect: (element: any) => void;
  onSelectRow: (rowId: string, row: any) => void;
  onUpdateBlock: (blockId: string, updates: any) => void;
  onDeleteBlock: (blockId: string) => void;
  onDuplicateBlock: (blockId: string) => void;
  onAddBlockToColumn: (columnId: string, blockType: string) => void;
  onDeleteRow: (rowId: string) => void;
  onDuplicateRow: (rowId: string) => void;
  getUploadUrl?: (file: File) => Promise<{ url: string; src?: string }>;
  contentWidth: string;
}

export const SectionRenderer: React.FC<SectionRendererProps> = ({
  section,
  sectionIndex,
  isFirstRow,
  highlightedRowId,
  hoveredRowId,
  hoveredContentRowId,
  setHoveredRowId,
  setHoveredContentRowId,
  selectedElement,
  onElementSelect,
  onSelectRow,
  onUpdateBlock,
  onDeleteBlock,
  onDuplicateBlock,
  onAddBlockToColumn,
  onDeleteRow,
  onDuplicateRow,
  getUploadUrl,
  contentWidth
}) => {
  return (
    <div>
      {(section.rows || []).map((row: any) => {
        const isHighlighted = row.id === highlightedRowId;
        const isSelected = selectedElement?.type === 'row' && selectedElement?.id === row.id;
        const isHovered = hoveredRowId === row.id;
        const rowStyle: React.CSSProperties = {
          width: '100%',
          backgroundColor: isHighlighted ? 'rgba(37, 99, 235, 0.06)' : 'transparent',
          border: (isSelected || isHovered) ? '1px dashed #2563eb' : '1px dashed transparent',
          margin: '8px 0',
          marginTop: isFirstRow ? '0' : '8px',
          transition: 'background-color 0.15s ease, border-color 0.15s ease',
          position: 'relative'
        };

        const contentContainerStyle: React.CSSProperties = {
          width: contentWidth,
          margin: '0 auto',
          padding: '0',
          backgroundColor: (hoveredContentRowId === row.id) ? 'rgba(37, 99, 235, 0.04)' : 'transparent',
          transition: 'background-color 0.15s ease'
        };
        
        return (
          <DraggableRow key={row.id} rowId={row.id}>
            <div 
              style={rowStyle}
              onMouseEnter={() => setHoveredRowId(row.id)}
              onMouseLeave={() => setHoveredRowId(null)}
              onClick={(e) => { e.stopPropagation(); onSelectRow(row.id, row); }}
            >
              {(isSelected || isHovered) && (
                <div style={{ position: 'absolute', top: '-8px', left: '8px', display: 'flex', gap: '6px', alignItems: 'center' }}>
                  <div style={{ backgroundColor: '#2563eb', color: 'white', fontSize: '10px', padding: '2px 6px', borderRadius: '3px', fontWeight: 600 }}>Row</div>
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); onDuplicateRow(row.id); }}
                    title="Duplicate row"
                    style={{ fontSize: '10px', padding: '2px 6px', backgroundColor: '#10b981', color: 'white', border: '1px solid #10b981', borderRadius: '3px', cursor: 'pointer' }}
                  >Duplicate</button>
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); onDeleteRow(row.id); }}
                    title="Delete row"
                    style={{ fontSize: '10px', padding: '2px 6px', backgroundColor: '#dc3545', color: 'white', border: '1px solid #dc3545', borderRadius: '3px', cursor: 'pointer' }}
                  >Delete</button>
                </div>
              )}
              <div 
                style={contentContainerStyle}
                onMouseEnter={() => setHoveredContentRowId(row.id)}
                onMouseLeave={() => setHoveredContentRowId(null)}
              >
                <div style={{ display: 'table', width: '100%' }}>
                  {(row.columns || []).map((column: any, columnIndex: number) => (
                    <div
                      key={column.id}
                      style={{
                        display: 'table-cell', width: column.width, verticalAlign: 'top',
                        padding: column.style?.padding ?? '0',
                        backgroundColor: column.style?.backgroundColor || 'transparent',
                        borderRight: columnIndex < row.columns.length - 1 ? '1px dashed #e5e7eb' : 'none'
                      }}
                    >
                      {(column.blocks || []).map((block: any) => (
                        <BlockRenderer
                          key={block.id}
                          block={block}
                          isSelected={selectedElement?.id === block.id}
                          onSelect={(e) => { e?.stopPropagation(); onElementSelect({ type: 'block', id: block.id, block }); }}
                          onUpdate={(updates) => onUpdateBlock(block.id, updates)}
                          onDelete={() => onDeleteBlock(block.id)}
                          onDuplicate={() => onDuplicateBlock(block.id)}
                          getUploadUrl={getUploadUrl}
                        />
                      ))}
                      <ColumnDropZone columnId={column.id} onAddBlock={(blockType) => onAddBlockToColumn(column.id, blockType)} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </DraggableRow>
        );
      })}
    </div>
  );
};