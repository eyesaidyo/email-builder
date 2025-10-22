import React, { useState } from 'react';
import { 
  Type, 
  Image, 
  MousePointer, 
  Minus, 
  Space, 
  Share2, 
  Code, 
  Layout,
  Columns,
  Search,
  Grid3X3,
  Palette
} from 'lucide-react';
import { clsx } from 'clsx';
import type { BlockType } from '../types/schema';

interface BlockLibraryProps {
  onBlockDragStart: (blockType: BlockType) => void;
}

interface BlockItem {
  type: BlockType;
  label: string;
  icon: React.ReactNode;
  category: 'structure' | 'content' | 'media';
}

const blockItems: BlockItem[] = [
  // Structure
  {
    type: 'section',
    label: 'Section',
    icon: <Layout size={18} />,
    category: 'structure',
  },
  {
    type: 'column',
    label: 'Columns',
    icon: <Columns size={18} />,
    category: 'structure',
  },
  {
    type: 'spacer',
    label: 'Spacer',
    icon: <Space size={18} />,
    category: 'structure',
  },
  {
    type: 'divider',
    label: 'Divider',
    icon: <Minus size={18} />,
    category: 'structure',
  },
  // Content
  {
    type: 'text',
    label: 'Text',
    icon: <Type size={18} />,
    category: 'content',
  },
  {
    type: 'button',
    label: 'Button',
    icon: <MousePointer size={18} />,
    category: 'content',
  },
  {
    type: 'html',
    label: 'HTML',
    icon: <Code size={18} />,
    category: 'content',
  },
  // Media
  {
    type: 'image',
    label: 'Image',
    icon: <Image size={18} />,
    category: 'media',
  },
  {
    type: 'social',
    label: 'Social',
    icon: <Share2 size={18} />,
    category: 'media',
  },
];

const categories = [
  { id: 'all', label: 'All', icon: <Grid3X3 size={16} /> },
  { id: 'structure', label: 'Structure', icon: <Layout size={16} /> },
  { id: 'content', label: 'Content', icon: <Type size={16} /> },
  { id: 'media', label: 'Media', icon: <Image size={16} /> },
];

export const BlockLibrary: React.FC<BlockLibraryProps> = ({ onBlockDragStart }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const handleDragStart = (e: React.DragEvent, blockType: BlockType) => {
    e.dataTransfer.setData('application/json', JSON.stringify({ type: 'NEW_BLOCK', blockType }));
    e.dataTransfer.effectAllowed = 'copy';
    onBlockDragStart(blockType);
  };

  const filteredBlocks = blockItems.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.label.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-72 bg-white border-r border-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-base font-semibold text-gray-900 mb-3">Content</h2>
        
        {/* Search */}
        <div className="relative mb-4">
          <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search blocks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-1">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={clsx(
                'flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200',
                activeCategory === category.id
                  ? 'bg-blue-100 text-blue-700 border border-blue-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              )}
            >
              {category.icon}
              {category.label}
            </button>
          ))}
        </div>
      </div>
      
      {/* Blocks Grid */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-2 gap-3">
          {filteredBlocks.map((item) => (
            <div
              key={item.type}
              draggable
              onDragStart={(e) => handleDragStart(e, item.type)}
              className="group relative bg-white border border-gray-200 rounded-lg p-4 cursor-grab hover:border-blue-300 hover:shadow-sm transition-all duration-200 active:cursor-grabbing"
            >
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center text-gray-600 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors duration-200">
                  {item.icon}
                </div>
                <span className="text-xs font-medium text-gray-700 group-hover:text-gray-900">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {filteredBlocks.length === 0 && (
          <div className="text-center py-8">
            <div className="text-gray-400 mb-2">
              <Search size={24} className="mx-auto" />
            </div>
            <p className="text-sm text-gray-500">No blocks found</p>
          </div>
        )}
      </div>
    </div>
  );
};
