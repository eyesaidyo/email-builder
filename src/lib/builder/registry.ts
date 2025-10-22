export const createBlock = (type: string) => {
  const baseId = `${type}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  switch (type) {
    case 'text':
      return {
        id: baseId,
        type: 'text',
        content: 'Click to edit text',
        style: {
          fontSize: '16px',
          color: '#000000',
          fontFamily: 'Arial, sans-serif',
          lineHeight: '1.5'
        }
      };
    
    case 'image':
      return {
        id: baseId,
        type: 'image',
        src: 'https://via.placeholder.com/300x200',
        alt: 'Image',
        style: {
          width: '100%',
          height: 'auto'
        }
      };
    
    case 'button':
      return {
        id: baseId,
        type: 'button',
        text: 'Click me',
        href: '#',
        style: {
          backgroundColor: '#007bff',
          color: '#ffffff',
          padding: '12px 24px',
          borderRadius: '4px',
          textAlign: 'center',
          textDecoration: 'none',
          display: 'inline-block'
        }
      };
    
    case 'divider':
      return {
        id: baseId,
        type: 'divider',
        style: {
          borderTop: '1px solid #cccccc',
          width: '100%',
          margin: '20px 0'
        }
      };
    
    case 'spacer':
      return {
        id: baseId,
        type: 'spacer',
        height: '20px',
        style: {}
      };
    
    case 'social':
      return {
        id: baseId,
        type: 'social',
        links: [
          { platform: 'facebook', url: '#' },
          { platform: 'twitter', url: '#' },
          { platform: 'instagram', url: '#' }
        ],
        style: {
          textAlign: 'center',
          iconSize: '24px',
          iconSpacing: '10px'
        }
      };
    
    case 'html':
      return {
        id: baseId,
        type: 'html',
        content: '<!-- Custom HTML -->',
        style: {}
      };
    
    default:
      return {
        id: baseId,
        type: 'text',
        content: 'Unknown block type',
        style: {}
      };
  }
};

export const blockRegistry: Record<string, any> = {
  text: { type: 'text', label: 'Text' },
  image: { type: 'image', label: 'Image' },
  button: { type: 'button', label: 'Button' },
  divider: { type: 'divider', label: 'Divider' },
  spacer: { type: 'spacer', label: 'Spacer' },
  social: { type: 'social', label: 'Social' },
  html: { type: 'html', label: 'HTML' }
};

