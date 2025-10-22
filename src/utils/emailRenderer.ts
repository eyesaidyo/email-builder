import type { EmailDesign, Block, Spacing } from '../types/schema';

// Email-safe CSS reset
const EMAIL_RESET = `
  body, table, td, p, a, li, blockquote {
    -webkit-text-size-adjust: 100%;
    -ms-text-size-adjust: 100%;
  }
  table, td {
    mso-table-lspace: 0pt;
    mso-table-rspace: 0pt;
  }
  img {
    -ms-interpolation-mode: bicubic;
    border: 0;
    outline: none;
    text-decoration: none;
  }
  table {
    border-collapse: collapse !important;
  }
  body {
    margin: 0 !important;
    padding: 0 !important;
    width: 100% !important;
    height: 100% !important;
  }
`;

// Convert spacing object to CSS padding/margin
const formatSpacing = (spacing?: Spacing): string => {
  if (!spacing) return '0';
  return `${spacing.top}px ${spacing.right}px ${spacing.bottom}px ${spacing.left}px`;
};

// Generate VML for Outlook button compatibility
const generateVMLButton = (
  content: string,
  href: string,
  backgroundColor: string,
  textColor: string,
  padding: Spacing,
  borderRadius: number
): string => {
  const width = 200; // Default button width for VML
  const height = padding.top + padding.bottom + 20; // Approximate height
  
  return `
    <!--[if mso]>
    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" 
                 href="${href}" 
                 style="height:${height}px;v-text-anchor:middle;width:${width}px;" 
                 arcsize="${Math.round((borderRadius / height) * 100)}%" 
                 stroke="f" 
                 fillcolor="${backgroundColor}">
      <w:anchorlock/>
      <center style="color:${textColor};font-family:Arial,sans-serif;font-size:16px;font-weight:bold;">
        ${content}
      </center>
    </v:roundrect>
    <![endif]-->
  `;
};

// Render individual blocks to HTML
const renderBlock = (block: Block): string => {
  const blockStyles: Record<string, string> = {};
  
  if (block.styles.backgroundColor) {
    blockStyles.backgroundColor = block.styles.backgroundColor;
  }
  if (block.styles.padding) {
    blockStyles.padding = formatSpacing(block.styles.padding);
  }
  if (block.styles.textAlign) {
    blockStyles.textAlign = block.styles.textAlign;
  }
  if (block.styles.border) {
    blockStyles.border = `${block.styles.border.width}px ${block.styles.border.style} ${block.styles.border.color}`;
  }
  if (block.styles.borderRadius) {
    blockStyles.borderRadius = `${block.styles.borderRadius}px`;
  }

  const styleString = Object.entries(blockStyles)
    .map(([key, value]) => `${key.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${value}`)
    .join('; ');

  switch (block.type) {
    case 'section': {
      const sectionBlock = block as Extract<Block, { type: 'section' }>;
      const childrenHtml = block.children?.map(renderBlock).join('') || '';
      
      return `
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td align="center" style="${styleString}">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" 
                     style="max-width: ${sectionBlock.settings.maxWidth}px; width: 100%;">
                <tr>
                  <td style="padding: 0;">
                    ${childrenHtml}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      `;
    }

    case 'column': {
      const columnBlock = block as Extract<Block, { type: 'column' }>;
      const childrenHtml = block.children?.map(renderBlock).join('') || '';
      
      return `
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="${columnBlock.settings.width}%">
          <tr>
            <td style="${styleString}">
              ${childrenHtml}
            </td>
          </tr>
        </table>
      `;
    }

    case 'text': {
      const textBlock = block as Extract<Block, { type: 'text' }>;
      const textStyles = [
        `font-size: ${textBlock.settings.fontSize}px`,
        `font-weight: ${textBlock.settings.fontWeight}`,
        `color: ${textBlock.settings.color}`,
        `line-height: ${textBlock.settings.lineHeight}`,
        styleString
      ].filter(Boolean).join('; ');

      return `
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td style="${textStyles}">
              ${textBlock.content}
            </td>
          </tr>
        </table>
      `;
    }

    case 'image': {
      const imageBlock = block as Extract<Block, { type: 'image' }>;
      const imgTag = `
        <img src="${imageBlock.settings.src}" 
             alt="${imageBlock.settings.alt}" 
             width="${imageBlock.settings.width}"
             ${imageBlock.settings.height ? `height="${imageBlock.settings.height}"` : ''}
             style="display: block; max-width: 100%; height: auto;" />
      `;

      const content = imageBlock.settings.linkUrl 
        ? `<a href="${imageBlock.settings.linkUrl}" style="text-decoration: none;">${imgTag}</a>`
        : imgTag;

      return `
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td align="${block.styles.textAlign || 'left'}" style="${styleString}">
              ${content}
            </td>
          </tr>
        </table>
      `;
    }

    case 'button': {
      const buttonBlock = block as Extract<Block, { type: 'button' }>;
      const buttonStyles = [
        `background-color: ${buttonBlock.settings.backgroundColor}`,
        `color: ${buttonBlock.settings.textColor}`,
        `font-size: ${buttonBlock.settings.fontSize}px`,
        `font-weight: ${buttonBlock.settings.fontWeight}`,
        `text-decoration: none`,
        `border-radius: ${buttonBlock.settings.borderRadius}px`,
        `padding: ${formatSpacing(buttonBlock.settings.padding)}`,
        `display: ${buttonBlock.settings.fullWidth ? 'block' : 'inline-block'}`,
      ].join('; ');

      const vmlButton = generateVMLButton(
        buttonBlock.content,
        buttonBlock.settings.linkUrl,
        buttonBlock.settings.backgroundColor,
        buttonBlock.settings.textColor,
        buttonBlock.settings.padding,
        buttonBlock.settings.borderRadius
      );

      return `
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td align="${block.styles.textAlign || 'left'}" style="${styleString}">
              ${vmlButton}
              <!--[if !mso]><!-->
              <a href="${buttonBlock.settings.linkUrl}" style="${buttonStyles}">
                ${buttonBlock.content}
              </a>
              <!--<![endif]-->
            </td>
          </tr>
        </table>
      `;
    }

    case 'divider': {
      const dividerBlock = block as Extract<Block, { type: 'divider' }>;
      
      return `
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td style="${styleString}">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="${dividerBlock.settings.width}%" align="center">
                <tr>
                  <td style="border-top: ${dividerBlock.settings.height}px ${dividerBlock.settings.style} ${dividerBlock.settings.color}; font-size: 0; line-height: 0;">
                    &nbsp;
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      `;
    }

    case 'spacer': {
      const spacerBlock = block as Extract<Block, { type: 'spacer' }>;
      
      return `
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td style="height: ${spacerBlock.settings.height}px; line-height: ${spacerBlock.settings.height}px; font-size: 0;">
              &nbsp;
            </td>
          </tr>
        </table>
      `;
    }

    case 'social': {
      const socialBlock = block as Extract<Block, { type: 'social' }>;
      const iconsHtml = socialBlock.settings.icons.map((icon, index) => `
        <td style="padding-right: ${index < socialBlock.settings.icons.length - 1 ? socialBlock.settings.spacing : 0}px;">
          <a href="${icon.url}" style="text-decoration: none;">
            <img src="https://via.placeholder.com/${socialBlock.settings.iconSize}x${socialBlock.settings.iconSize}/cccccc/666666?text=${icon.platform[0].toUpperCase()}" 
                 alt="${icon.platform}" 
                 width="${socialBlock.settings.iconSize}" 
                 height="${socialBlock.settings.iconSize}"
                 style="display: block;" />
          </a>
        </td>
      `).join('');

      return `
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td align="${block.styles.textAlign || 'center'}" style="${styleString}">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  ${iconsHtml}
                </tr>
              </table>
            </td>
          </tr>
        </table>
      `;
    }

    case 'html': {
      const htmlBlock = block as Extract<Block, { type: 'html' }>;
      
      return `
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td style="${styleString}">
              ${htmlBlock.content}
            </td>
          </tr>
        </table>
      `;
    }

    default:
      return `<!-- Unknown block type: ${(block as any).type} -->`;
  }
};

// Main function to render email design to HTML
export const renderEmailHTML = (design: EmailDesign): string => {
  const bodyStyles = [
    `background-color: ${design.body.backgroundColor}`,
    `font-family: ${design.body.fontFamily}`,
    'margin: 0',
    'padding: 0',
    'width: 100%',
    'height: 100%',
  ].join('; ');

  const blocksHtml = design.body.children.map(renderBlock).join('');

  return `
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="x-apple-disable-message-reformatting" />
  <!--[if !mso]><!-->
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <!--<![endif]-->
  <title>${design.name}</title>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:AllowPNG/>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
  <style type="text/css">
    ${EMAIL_RESET}
    
    @media only screen and (max-width: 600px) {
      .mobile-stack {
        width: 100% !important;
        display: block !important;
      }
      .mobile-hide {
        display: none !important;
      }
      .mobile-center {
        text-align: center !important;
      }
    }
  </style>
</head>
<body style="${bodyStyles}">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: ${design.body.backgroundColor};">
    <tr>
      <td>
        ${blocksHtml}
      </td>
    </tr>
  </table>
</body>
</html>`.trim();
};
