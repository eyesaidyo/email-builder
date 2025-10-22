export const designToPlainText = (design: any): string => {
  let text = '';
  
  if (design.subject) {
    text += `Subject: ${design.subject}\n\n`;
  }
  
  if (design.preheader) {
    text += `${design.preheader}\n\n`;
  }
  
  const sections = design.sections || [];
  
  sections.forEach((section: any) => {
    (section.rows || []).forEach((row: any) => {
      (row.columns || []).forEach((column: any) => {
        (column.blocks || []).forEach((block: any) => {
          text += blockToPlainText(block);
        });
      });
    });
  });
  
  return text.trim();
};

const blockToPlainText = (block: any): string => {
  switch (block.type) {
    case 'text':
      return `${block.content}\n\n`;
    
    case 'image':
      return `[Image: ${block.alt || 'Image'}]\n\n`;
    
    case 'button':
      return `${block.text}\n\n`;
    
    case 'divider':
      return '---\n\n';
    
    case 'spacer':
      return '\n';
    
    case 'social':
      const socialLinks = (block.links || []).map((link: any) => `${link.platform}: ${link.url}`).join(', ');
      return `Social Links: ${socialLinks}\n\n`;
    
    case 'html':
      // Strip HTML tags for plain text
      return block.content.replace(/<[^>]*>/g, '') + '\n\n';
    
    default:
      return '';
  }
};

