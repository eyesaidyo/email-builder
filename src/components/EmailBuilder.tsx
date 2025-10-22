import React, { useState, useCallback, useRef, useEffect } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Topbar } from './Topbar';
import { MiddlePanel } from './MiddlePanel';
import { RightPanel } from './RightPanel';
import { Canvas } from './Canvas';
import { PreviewModal } from './PreviewModal';
import { createEmptyDesign } from '../lib/builder/schema';
import { HistoryManager } from '../lib/builder/history';
import { serializeToHtml } from '../lib/email/serializeToHtml';
import { inlineCss } from '../lib/email/inlineCss';
import { designToPlainText } from '../lib/email/plainText';

interface EmailBuilderProps {
  value?: any;
  onChange?: (design: any) => void;
  onExport?: (result: any) => void;
  getUploadUrl?: (file: File) => Promise<{ url: string; src?: string }>;
  theme?: any;
  className?: string;
}

export const EmailBuilder: React.FC<EmailBuilderProps> = ({
  value = null,
  onChange = () => {},
  onExport = () => {},
  getUploadUrl = null,
  theme = {},
  className = ''
}) => {
  // Initialize design state
  const [design, setDesign] = useState(() => value || createEmptyDesign());
  const [selectedElement, setSelectedElement] = useState(null);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'content' | 'blocks' | 'body'>('content');
  
  // History management
  const historyRef = useRef(new HistoryManager(design));
  const [historyInfo, setHistoryInfo] = useState(historyRef.current.getHistoryInfo());
  
  // Update design and notify parent
  const updateDesign = useCallback((newDesign, action = 'Update') => {
    setDesign(newDesign);
    historyRef.current.pushState(newDesign, action);
    setHistoryInfo(historyRef.current.getHistoryInfo());
    onChange(newDesign);
  }, [onChange]);
  
  // Undo/Redo handlers
  const handleUndo = useCallback(() => {
    const previousState = historyRef.current.undo();
    if (previousState) {
      setDesign(previousState);
      setHistoryInfo(historyRef.current.getHistoryInfo());
      onChange(previousState);
    }
  }, [onChange]);
  
  const handleRedo = useCallback(() => {
    const nextState = historyRef.current.redo();
    if (nextState) {
      setDesign(nextState);
      setHistoryInfo(historyRef.current.getHistoryInfo());
      onChange(nextState);
    }
  }, [onChange]);
  
  // Export handlers
  const handleExport = useCallback(async () => {
    const html = serializeToHtml(design);
    const inlinedHtml = inlineCss(html);
    const plainText = designToPlainText(design);
    
    const exportResult = {
      html: inlinedHtml,
      text: plainText,
      design: design
    };
    
    onExport(exportResult);
    return exportResult;
  }, [design, onExport]);
  
  // Import handler
  const handleImport = useCallback((importedDesign) => {
    setDesign(importedDesign);
    historyRef.current = new HistoryManager(importedDesign);
    setHistoryInfo(historyRef.current.getHistoryInfo());
    onChange(importedDesign);
  }, [onChange]);
  
  // Preview handlers
  const handlePreview = useCallback(() => {
    setIsPreviewOpen(true);
  }, []);
  
  const handleClosePreview = useCallback(() => {
    setIsPreviewOpen(false);
  }, []);
  
  // Update design when value prop changes
  useEffect(() => {
    if (value && value !== design) {
      setDesign(value);
      historyRef.current = new HistoryManager(value);
      setHistoryInfo(historyRef.current.getHistoryInfo());
    }
  }, [value, design]);
  
  return (
    <DndProvider backend={HTML5Backend}>
      <div className={`email-builder ${className}`} style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        height: '100vh',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        backgroundColor: '#f8f9fa',
        ...theme 
      }}>
        {/* Top Toolbar */}
        <Topbar
          onUndo={handleUndo}
          onRedo={handleRedo}
          canUndo={historyInfo.canUndo}
          canRedo={historyInfo.canRedo}
          onPreview={handlePreview}
          onExport={handleExport}
          onImport={handleImport}
          previewMode={previewMode}
          onPreviewModeChange={setPreviewMode}
        />
        
        {/* Main Content Area */}
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          {/* Left Canvas - Email Body */}
          <div style={{ 
            flex: 1, 
            display: 'flex', 
            flexDirection: 'column',
            overflow: 'hidden',
            backgroundColor: design.globalStyle?.backgroundColor || '#f8f9fa'
          }}>
            <Canvas
              design={design}
              onDesignChange={updateDesign}
              selectedElement={selectedElement}
              onElementSelect={setSelectedElement}
              previewMode={previewMode}
              getUploadUrl={getUploadUrl}
            />
          </div>
          
          {/* Middle Panel - Contextual Menu */}
          <MiddlePanel
            selectedTab={selectedTab}
            selectedElement={selectedElement}
            onElementSelect={setSelectedElement}
            onDesignChange={updateDesign}
            design={design}
          />
          
          {/* Right Panel - Tabbed Properties */}
          <RightPanel
            selectedTab={selectedTab}
            onTabChange={setSelectedTab}
            selectedElement={selectedElement}
            design={design}
            onDesignChange={updateDesign}
            onElementSelect={setSelectedElement}
          />
        </div>
        
        {/* Preview Modal */}
        {isPreviewOpen && (
          <PreviewModal
            design={design}
            previewMode={previewMode}
            onClose={handleClosePreview}
            onPreviewModeChange={setPreviewMode}
          />
        )}
      </div>
    </DndProvider>
  );
};
