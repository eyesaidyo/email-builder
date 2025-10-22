'use client'

import React from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { EmailBuilder } from '../src/components/EmailBuilder';

export default function Home() {
  const handleDesignChange = (design: any) => {
    console.log('Design changed:', design);
  };

  const handleExport = (result: any) => {
    console.log('Export result:', result);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="h-screen w-screen">
        <EmailBuilder
          onChange={handleDesignChange}
          onExport={handleExport}
          className="h-full"
        />
      </div>
    </DndProvider>
  );
}
