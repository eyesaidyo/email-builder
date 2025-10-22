import React, { useState, useCallback, useEffect } from 'react';
import { useDrop } from 'react-dnd';
import { createBlock } from '../lib/builder/registry';
import { SectionRenderer } from './SectionRenderer';
import { RowDropZone } from './RowDropZone';
import { DragPreview } from './DragPreview';

interface CanvasProps {
  design: any;
  onDesignChange: (design: any, action?: string) => void;
  selectedElement: any;
  onElementSelect: (element: any) => void;
  previewMode: 'desktop' | 'mobile';
  getUploadUrl?: (file: File) => Promise<{ url: string; src?: string }>;
}

export const Canvas: React.FC<CanvasProps> = ({
  design,
  onDesignChange,
  selectedElement,
  onElementSelect,
  previewMode,
  getUploadUrl
}) => {
  const [highlightedRowId, setHighlightedRowId] = useState<string | null>(null);
  const [dragPreview, setDragPreview] = useState<any>(null);
  const [hoveredRowId, setHoveredRowId] = useState<string | null>(null);
  const [hoveredContentRowId, setHoveredContentRowId] = useState<string | null>(null);

  const contentWidth = previewMode === 'mobile' ? '375px' : '500px';
  const bodyBg = design.globalStyle?.backgroundColor || 'transparent';
  const emailContainerStyle = {
    width: '100%',
    margin: '0',
    backgroundColor: bodyBg,
    boxShadow: 'none',
    borderRadius: '0',
    border: 'none',
    padding: '0',
    minHeight: '400px'
  };

  // Make the email body the drop target
  const [{ isOver }, drop] = useDrop(() => ({
    accept: ['BLOCK', 'LAYOUT'],
    hover: (item: any, monitor) => {
      if (monitor.isOver({ shallow: true })) setDragPreview(item);
    },
    drop: (item: any, monitor) => {
      if (item?.widths) handleInsertLayoutAtIndex(item.widths, getRowCount());
      else if (item?.blockType) handleAddBlock(item.blockType);
      setDragPreview(null);
    },
    collect: (monitor) => ({ isOver: monitor.isOver({ shallow: true }) })
  }));

  useEffect(() => { if (!isOver) setDragPreview(null); }, [isOver]);

  const getRowCount = () => (design.sections?.[0]?.rows?.length || 0);

  const handleInsertLayoutAtIndex = useCallback((widths: string[], index: number) => {
    const newDesign = { ...design };
    const newRowId = `row_${Date.now()}`;
    const newRow = {
      id: newRowId,
      columns: widths.map((w) => ({ id: `col_${Date.now()}_${Math.random().toString(36).slice(2,7)}`, width: w, blocks: [], style: {} })),
      style: {}
    };
    if (!newDesign.sections || newDesign.sections.length === 0) newDesign.sections = [{ id: `section_${Date.now()}`, rows: [newRow], style: {} }];
    else newDesign.sections[0].rows.splice(Math.max(0, Math.min(index, newDesign.sections[0].rows.length)), 0, newRow);
    setHighlightedRowId(newRowId);
    setTimeout(() => setHighlightedRowId((prev) => (prev === newRowId ? null : prev)), 1500);
    onDesignChange(newDesign, `Insert layout at ${index}: ${widths.join('+')}`);
  }, [design, onDesignChange]);

  const handleAddBlock = useCallback((blockType: string) => {
    const newBlock = createBlock(blockType);
    const newDesign = { ...design };
    if (newDesign.sections?.[0]?.rows?.[0]?.columns?.[0]) newDesign.sections[0].rows[0].columns[0].blocks.push(newBlock);
    else newDesign.sections = [{ id: `section_${Date.now()}`, rows: [{ id: `row_${Date.now()}`, columns: [{ id: `col_${Date.now()}`, width: '100%', blocks: [newBlock] }] }] }];
    onDesignChange(newDesign, `Add ${blockType} block`);
  }, [design, onDesignChange]);

  const handleAddBlockToColumn = useCallback((columnId: string, blockType: string) => {
    const newBlock = createBlock(blockType);
    const newDesign = { ...design };
    for (const section of newDesign.sections || []) {
      for (const row of section.rows || []) {
        const col = (row.columns || []).find(c => c.id === columnId);
        if (col) { col.blocks.push(newBlock); onDesignChange(newDesign, `Add ${blockType} to column`); return; }
      }
    }
  }, [design, onDesignChange]);

  const handleSelectRow = useCallback((rowId: string, row: any) => { onElementSelect({ type: 'row', id: rowId, row }); }, [onElementSelect]);

  const handleUpdateBlock = useCallback((blockId: string, updates: any) => {
    const newDesign = { ...design };
    for (const section of newDesign.sections || []) {
      for (const row of section.rows || []) {
        for (const column of row.columns || []) {
          const idx = (column.blocks || []).findIndex(b => b.id === blockId);
          if (idx !== -1) { column.blocks[idx] = { ...column.blocks[idx], ...updates }; onDesignChange(newDesign, 'Update block'); return; }
        }
      }
    }
  }, [design, onDesignChange]);

  const handleDeleteBlock = useCallback((blockId: string) => {
    const newDesign = { ...design };
    for (const section of newDesign.sections || []) {
      for (const row of section.rows || []) {
        for (const column of row.columns || []) {
          const idx = (column.blocks || []).findIndex(b => b.id === blockId);
          if (idx !== -1) { column.blocks.splice(idx, 1); onDesignChange(newDesign, 'Delete block'); if (selectedElement?.id === blockId) onElementSelect(null); return; }
        }
      }
    }
  }, [design, onDesignChange, selectedElement, onElementSelect]);

  const handleDuplicateBlock = useCallback((blockId: string) => {
    const newDesign = { ...design };
    for (const section of newDesign.sections || []) {
      for (const row of section.rows || []) {
        for (const column of row.columns || []) {
          const idx = (column.blocks || []).findIndex(b => b.id === blockId);
          if (idx !== -1) { const orig = column.blocks[idx]; const dup = { ...orig, id: `${orig.type}_${Date.now()}_${Math.random().toString(36).substr(2,9)}` }; column.blocks.splice(idx + 1, 0, dup); onDesignChange(newDesign, 'Duplicate block'); return; }
        }
      }
    }
  }, [design, onDesignChange]);

  const handleDeleteRow = useCallback((rowId: string) => {
    const newDesign = { ...design };
    for (const section of newDesign.sections || []) {
      const idx = (section.rows || []).findIndex(r => r.id === rowId);
      if (idx !== -1) {
        section.rows.splice(idx, 1);
        onDesignChange(newDesign, 'Delete row');
        if (selectedElement?.type === 'row' && selectedElement?.id === rowId) onElementSelect(null);
        return;
      }
    }
  }, [design, onDesignChange, selectedElement, onElementSelect]);

  const handleDuplicateRow = useCallback((rowId: string) => {
    const newDesign = { ...design };
    for (const section of newDesign.sections || []) {
      const idx = (section.rows || []).findIndex(r => r.id === rowId);
      if (idx !== -1) {
        const orig = section.rows[idx];
        const cloneBlock = (b: any) => ({ ...b, id: `${b.type || 'block'}_${Date.now()}_${Math.random().toString(36).substr(2,9)}` });
        const clonedRow = {
          ...orig,
          id: `row_${Date.now()}_${Math.random().toString(36).substr(2,7)}`,
          columns: (orig.columns || []).map(c => ({
            ...c,
            id: `col_${Date.now()}_${Math.random().toString(36).substr(2,7)}`,
            blocks: (c.blocks || []).map(cloneBlock)
          }))
        };
        section.rows.splice(idx + 1, 0, clonedRow);
        onDesignChange(newDesign, 'Duplicate row');
        return;
      }
    }
  }, [design, onDesignChange]);

  const handleMoveRow = useCallback((fromRowId: string, toIndex: number) => {
    const newDesign = { ...design };
    const rows = newDesign.sections?.[0]?.rows || [];
    const fromIndex = rows.findIndex(r => r.id === fromRowId);
    if (fromIndex === -1) return;
    const [moved] = rows.splice(fromIndex, 1);
    const clampedIndex = Math.max(0, Math.min(toIndex, rows.length));
    rows.splice(clampedIndex, 0, moved);
    onDesignChange(newDesign, 'Move row');
  }, [design, onDesignChange]);

  const hasAnyRows = (design.sections?.[0]?.rows?.length || 0) > 0;

  return (
    <div ref={drop as any} style={emailContainerStyle}>
      {/* Top insert zone */}
      <RowDropZone index={0} onInsert={handleInsertLayoutAtIndex} onMoveRow={handleMoveRow} isTop />

      {(design.sections?.[0]?.rows || []).map((row: any, idx: number) => (
        <div key={row.id}>
          <SectionRenderer
            section={{ rows: [row] }}
            sectionIndex={0}
            isFirstRow={idx === 0}
            highlightedRowId={highlightedRowId}
            hoveredRowId={hoveredRowId}
            hoveredContentRowId={hoveredContentRowId}
            setHoveredRowId={setHoveredRowId}
            setHoveredContentRowId={setHoveredContentRowId}
            selectedElement={selectedElement}
            onElementSelect={onElementSelect}
            onSelectRow={handleSelectRow}
            onUpdateBlock={handleUpdateBlock}
            onDeleteBlock={handleDeleteBlock}
            onDuplicateBlock={handleDuplicateBlock}
            onAddBlockToColumn={handleAddBlockToColumn}
            onDeleteRow={handleDeleteRow}
            onDuplicateRow={handleDuplicateRow}
            getUploadUrl={getUploadUrl}
            contentWidth={contentWidth}
          />
          <RowDropZone index={idx + 1} onInsert={handleInsertLayoutAtIndex} onMoveRow={handleMoveRow} />
        </div>
      ))}

      {dragPreview && <DragPreview item={dragPreview} />}

      {!hasAnyRows && (
        <div style={{
          border: '2px dashed #2563eb', background: 'rgba(37, 99, 235, 0.06)', color: '#1f2937',
          borderRadius: '8px', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center',
          textAlign: 'center', fontSize: '14px', fontWeight: 500
        }}>
          Drag blocks here to start building your email (500px content area)
        </div>
      )}
    </div>
  );
};