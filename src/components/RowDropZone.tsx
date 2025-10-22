import React from 'react';
import { useDrop } from 'react-dnd';

interface RowDropZoneProps {
  index: number;
  onInsert: (widths: string[], index: number) => void;
  onMoveRow?: (rowId: string, index: number) => void;
  isTop?: boolean;
}

export const RowDropZone: React.FC<RowDropZoneProps> = ({ index, onInsert, onMoveRow, isTop = false }) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: ['LAYOUT', 'ROW'],
    drop: (item: any) => {
      if (item?.type === 'ROW' && item.rowId) {
        onMoveRow?.(item.rowId, index);
      } else if (item?.widths) {
        onInsert(item.widths, index);
      }
    },
    collect: (monitor) => ({ isOver: monitor.isOver() })
  }));
  
  return (
    <div ref={drop as any} style={{
      height: isTop ? '8px' : '16px',
      margin: isTop ? '0 0 6px 0' : '6px 0',
      border: isOver ? '2px dashed #2563eb' : '1px dashed transparent',
      backgroundColor: isOver ? 'rgba(37, 99, 235, 0.06)' : 'transparent',
      borderRadius: '4px',
      transition: 'all 0.15s ease'
    }} />
  );
};
