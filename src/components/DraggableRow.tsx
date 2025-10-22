import React from 'react';
import { useDrag } from 'react-dnd';

interface DraggableRowProps {
  rowId: string;
  children: React.ReactNode;
}

export const DraggableRow: React.FC<DraggableRowProps> = ({ rowId, children }) => {
  const [, drag] = useDrag(() => ({
    type: 'ROW',
    item: { type: 'ROW', rowId }
  }), [rowId]);
  
  return (
    <div ref={drag as any}>
      {children}
    </div>
  );
};
