export const serializeToHtml = (design: any): string => {
  const sections = design.sections || [];
  const globalStyle = design.globalStyle || {};
  
  let html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${design.subject || 'Email'}</title>
  <style>
    body { margin: 0; padding: 0; background-color: ${globalStyle.backgroundColor || '#ffffff'}; }
    .email-container { max-width: ${globalStyle.contentWidth || '600px'}; margin: 0 auto; }
    @media only screen and (max-width: 600px) {
      .email-container { width: 100% !important; }
    }
  </style>
</head>
<body>
  <div class="email-container">
`;

  sections.forEach((section: any) => {
    html += '<div class="section">';
    
    (section.rows || []).forEach((row: any) => {
      html += '<div class="row" style="display: table; width: 100%;">';
      
      (row.columns || []).forEach((column: any) => {
        html += `<div class="column" style="display: table-cell; width: ${column.width}; vertical-align: top; padding: ${column.style?.padding || '0'}; background-color: ${column.style?.backgroundColor || 'transparent'};">
          <div class="column-content">`;
        
        (column.blocks || []).forEach((block: any) => {
          html += renderBlock(block);
        });
        
        html += '</div></div>';
      });
      
      html += '</div>';
    });
    
    html += '</div>';
  });

  html += `
  </div>
</body>
</html>`;

  return html;
};

const renderBlock = (block: any): string => {
  const style = block.style || {};
  const styleString = Object.entries(style)
    .map(([key, value]) => `${key.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${value}`)
    .join('; ');

  switch (block.type) {
    case 'text':
      return `<div style="${styleString}">${block.content}</div>`;
    
    case 'image':
      const imgTag = `<img src="${block.src}" alt="${block.alt || ''}" style="${styleString}" />`;
      return block.href ? `<a href="${block.href}">${imgTag}</a>` : imgTag;
    
    case 'button':
      return `<a href="${block.href}" style="${styleString}">${block.text}</a>`;
    
    case 'divider':
      return `<hr style="${styleString}" />`;
    
    case 'spacer':
      return `<div style="height: ${block.height}; ${styleString}"></div>`;
    
    case 'social':
      const socialLinks = (block.links || []).map((link: any) => 
        `<a href="${link.url}" style="margin-right: ${style.iconSpacing || '10px'}; text-decoration: none;">
          <span style="font-size: ${style.iconSize || '24px'};">${getSocialIcon(link.platform)}</span>
        </a>`
      ).join('');
      return `<div style="${styleString}">${socialLinks}</div>`;
    
    case 'html':
      return `<div style="${styleString}">${block.content}</div>`;
    
    default:
      return `<div style="${styleString}">Unknown block: ${block.type}</div>`;
  }
};

const getSocialIcon = (platform: string): string => {
  const icons: Record<string, string> = {
    facebook: '📘',
    twitter: '🐦',
    instagram: '📷',
    linkedin: '💼',
    youtube: '📺'
  };
  return icons[platform] || '🔗';
};

