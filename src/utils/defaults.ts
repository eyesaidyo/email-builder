import type { EmailDesign, Block, BlockType, Spacing } from '../types/schema';

// Default spacing values
export const DEFAULT_SPACING: Spacing = {
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
};

// Default email design
export const createDefaultDesign = (): EmailDesign => ({
  id: crypto.randomUUID(),
  name: 'Untitled Email',
  version: '1.0.0',
  body: {
    backgroundColor: '#f4f4f4',
    fontFamily: 'Arial, sans-serif',
    children: [],
  },
  globalStyles: {
    fonts: ['Arial', 'Helvetica', 'Georgia', 'Times New Roman'],
    colors: ['#000000', '#ffffff', '#007bff', '#28a745', '#dc3545', '#ffc107'],
    spacing: {
      small: 8,
      medium: 16,
      large: 32,
    },
  },
});

// Block factory functions
export const createBlock = (type: BlockType): Block => {
  const baseId = crypto.randomUUID();
  
  switch (type) {
    case 'section':
      return {
        id: baseId,
        type: 'section',
        styles: {
          backgroundColor: '#ffffff',
          padding: { top: 20, right: 20, bottom: 20, left: 20 },
        },
        settings: {
          fullWidth: false,
          maxWidth: 600,
          columnsGap: 16,
        },
        children: [],
      };
      
    case 'column':
      return {
        id: baseId,
        type: 'column',
        styles: {
          padding: { top: 10, right: 10, bottom: 10, left: 10 },
        },
        settings: {
          width: 100,
          mobileStack: true,
        },
        children: [],
      };
      
    case 'text':
      return {
        id: baseId,
        type: 'text',
        content: 'Click to edit text',
        styles: {
          padding: { top: 10, right: 10, bottom: 10, left: 10 },
        },
        settings: {
          fontSize: 16,
          fontWeight: 'normal',
          color: '#000000',
          lineHeight: 1.5,
          linkColor: '#007bff',
        },
      };
      
    case 'image':
      return {
        id: baseId,
        type: 'image',
        styles: {
          padding: { top: 10, right: 10, bottom: 10, left: 10 },
          textAlign: 'center',
        },
        settings: {
          src: 'https://via.placeholder.com/300x200',
          alt: 'Image',
          width: 300,
          autoWidth: false,
        },
      };
      
    case 'button':
      return {
        id: baseId,
        type: 'button',
        content: 'Click me',
        styles: {
          padding: { top: 10, right: 10, bottom: 10, left: 10 },
          textAlign: 'center',
        },
        settings: {
          linkUrl: '#',
          backgroundColor: '#007bff',
          textColor: '#ffffff',
          fontSize: 16,
          fontWeight: 'bold',
          borderRadius: 4,
          padding: { top: 12, right: 24, bottom: 12, left: 24 },
          fullWidth: false,
        },
      };
      
    case 'divider':
      return {
        id: baseId,
        type: 'divider',
        styles: {
          padding: { top: 10, right: 10, bottom: 10, left: 10 },
        },
        settings: {
          width: 100,
          height: 1,
          color: '#cccccc',
          style: 'solid',
        },
      };
      
    case 'spacer':
      return {
        id: baseId,
        type: 'spacer',
        styles: {},
        settings: {
          height: 20,
        },
      };
      
    case 'social':
      return {
        id: baseId,
        type: 'social',
        styles: {
          padding: { top: 10, right: 10, bottom: 10, left: 10 },
          textAlign: 'center',
        },
        settings: {
          icons: [
            { platform: 'facebook', url: '#' },
            { platform: 'twitter', url: '#' },
            { platform: 'instagram', url: '#' },
          ],
          iconSize: 24,
          spacing: 8,
        },
      };
      
    case 'html':
      return {
        id: baseId,
        type: 'html',
        content: '<!-- Custom HTML -->',
        styles: {
          padding: { top: 10, right: 10, bottom: 10, left: 10 },
        },
      };
      
    default:
      throw new Error(`Unknown block type: ${type}`);
  }
};
