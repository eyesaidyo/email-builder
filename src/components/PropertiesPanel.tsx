import React from 'react';
import { Settings, Palette, Type, Layout, Smartphone } from 'lucide-react';
import { clsx } from 'clsx';
import type { Block } from '../types/schema';

interface PropertiesPanelProps {
  selectedBlock: Block | null;
  onBlockUpdate: (blockId: string, updates: Partial<Block>) => void;
}

interface TabItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const tabs: TabItem[] = [
  { id: 'content', label: 'Content', icon: <Type size={16} /> },
  { id: 'design', label: 'Design', icon: <Palette size={16} /> },
  { id: 'settings', label: 'Settings', icon: <Settings size={16} /> },
];

export const PropertiesPanel: React.FC<PropertiesPanelProps> = ({
  selectedBlock,
  onBlockUpdate,
}) => {
  const [activeTab, setActiveTab] = React.useState('content');

  if (!selectedBlock) {
    return (
      <div className="w-80 bg-white border-l border-gray-200 flex flex-col h-full">
        <div className="p-6 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <Layout size={24} className="text-gray-400" />
          </div>
          <h3 className="text-base font-medium text-gray-900 mb-2">No block selected</h3>
          <p className="text-sm text-gray-500">
            Click on any block in the canvas to edit its properties
          </p>
        </div>
      </div>
    );
  }

  const renderContentTab = () => {
    switch (selectedBlock.type) {
      case 'text':
        const textBlock = selectedBlock as Extract<Block, { type: 'text' }>;
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Text Content
              </label>
              <textarea
                value={textBlock.content}
                onChange={(e) => onBlockUpdate(selectedBlock.id, { content: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                rows={4}
                placeholder="Enter your text..."
              />
            </div>
          </div>
        );

      case 'button':
        const buttonBlock = selectedBlock as Extract<Block, { type: 'button' }>;
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Button Text
              </label>
              <input
                type="text"
                value={buttonBlock.content}
                onChange={(e) => onBlockUpdate(selectedBlock.id, { content: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Button text..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Link URL
              </label>
              <input
                type="url"
                value={buttonBlock.settings.linkUrl}
                onChange={(e) => onBlockUpdate(selectedBlock.id, { 
                  settings: { ...buttonBlock.settings, linkUrl: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="https://..."
              />
            </div>
          </div>
        );

      case 'image':
        const imageBlock = selectedBlock as Extract<Block, { type: 'image' }>;
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Image URL
              </label>
              <input
                type="url"
                value={imageBlock.settings.src}
                onChange={(e) => onBlockUpdate(selectedBlock.id, { 
                  settings: { ...imageBlock.settings, src: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Image URL..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Alt Text
              </label>
              <input
                type="text"
                value={imageBlock.settings.alt}
                onChange={(e) => onBlockUpdate(selectedBlock.id, { 
                  settings: { ...imageBlock.settings, alt: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Alt text..."
              />
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-8">
            <p className="text-sm text-gray-500">No content options for this block type</p>
          </div>
        );
    }
  };

  const renderDesignTab = () => {
    return (
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Background Color
          </label>
          <div className="flex gap-2">
            <input
              type="color"
              value={selectedBlock.styles.backgroundColor || '#ffffff'}
              onChange={(e) => onBlockUpdate(selectedBlock.id, { 
                styles: { ...selectedBlock.styles, backgroundColor: e.target.value }
              })}
              className="w-12 h-10 border border-gray-200 rounded-lg cursor-pointer"
            />
            <input
              type="text"
              value={selectedBlock.styles.backgroundColor || '#ffffff'}
              onChange={(e) => onBlockUpdate(selectedBlock.id, { 
                styles: { ...selectedBlock.styles, backgroundColor: e.target.value }
              })}
              className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="#ffffff"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Padding
          </label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              value={selectedBlock.styles.padding?.top || 0}
              onChange={(e) => onBlockUpdate(selectedBlock.id, { 
                styles: { 
                  ...selectedBlock.styles, 
                  padding: { 
                    ...selectedBlock.styles.padding,
                    top: parseInt(e.target.value) || 0,
                    right: selectedBlock.styles.padding?.right || 0,
                    bottom: selectedBlock.styles.padding?.bottom || 0,
                    left: selectedBlock.styles.padding?.left || 0,
                  }
                }
              })}
              className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Top"
            />
            <input
              type="number"
              value={selectedBlock.styles.padding?.right || 0}
              onChange={(e) => onBlockUpdate(selectedBlock.id, { 
                styles: { 
                  ...selectedBlock.styles, 
                  padding: { 
                    ...selectedBlock.styles.padding,
                    top: selectedBlock.styles.padding?.top || 0,
                    right: parseInt(e.target.value) || 0,
                    bottom: selectedBlock.styles.padding?.bottom || 0,
                    left: selectedBlock.styles.padding?.left || 0,
                  }
                }
              })}
              className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Right"
            />
            <input
              type="number"
              value={selectedBlock.styles.padding?.bottom || 0}
              onChange={(e) => onBlockUpdate(selectedBlock.id, { 
                styles: { 
                  ...selectedBlock.styles, 
                  padding: { 
                    ...selectedBlock.styles.padding,
                    top: selectedBlock.styles.padding?.top || 0,
                    right: selectedBlock.styles.padding?.right || 0,
                    bottom: parseInt(e.target.value) || 0,
                    left: selectedBlock.styles.padding?.left || 0,
                  }
                }
              })}
              className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Bottom"
            />
            <input
              type="number"
              value={selectedBlock.styles.padding?.left || 0}
              onChange={(e) => onBlockUpdate(selectedBlock.id, { 
                styles: { 
                  ...selectedBlock.styles, 
                  padding: { 
                    ...selectedBlock.styles.padding,
                    top: selectedBlock.styles.padding?.top || 0,
                    right: selectedBlock.styles.padding?.right || 0,
                    bottom: selectedBlock.styles.padding?.bottom || 0,
                    left: parseInt(e.target.value) || 0,
                  }
                }
              })}
              className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Left"
            />
          </div>
        </div>
      </div>
    );
  };

  const renderSettingsTab = () => {
    return (
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Block ID
          </label>
          <input
            type="text"
            value={selectedBlock.id}
            readOnly
            className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Block Type
          </label>
          <input
            type="text"
            value={selectedBlock.type}
            readOnly
            className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-500 capitalize"
          />
        </div>
      </div>
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'content':
        return renderContentTab();
      case 'design':
        return renderDesignTab();
      case 'settings':
        return renderSettingsTab();
      default:
        return null;
    }
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-base font-semibold text-gray-900 mb-3">
          {selectedBlock.type.charAt(0).toUpperCase() + selectedBlock.type.slice(1)} Block
        </h3>
        
        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={clsx(
                'flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200',
                activeTab === tab.id
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
              )}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {renderTabContent()}
      </div>
    </div>
  );
};

