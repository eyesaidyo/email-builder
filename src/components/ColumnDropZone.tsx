import React from 'react';
import { useDrop } from 'react-dnd';

interface ColumnDropZoneProps {
  columnId: string;
  onAddBlock: (blockType: string) => void;
}

export const ColumnDropZone: React.FC<ColumnDropZoneProps> = ({ columnId, onAddBlock }) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'BLOCK',
    drop: (item: any) => onAddBlock(item.blockType),
    collect: (monitor) => ({ isOver: monitor.isOver() })
  }));
  
  return (
    <div ref={drop as any} style={{
      minHeight: isOver ? '40px' : '20px',
      backgroundColor: isOver ? 'rgba(37, 99, 235, 0.06)' : 'transparent',
      border: isOver ? '2px dashed #2563eb' : '1px dashed transparent',
      borderRadius: '4px',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: '12px', color: '#6b7280', transition: 'all 0.15s ease'
    }}>{isOver ? 'Drop here' : ''}</div>
  );
};
