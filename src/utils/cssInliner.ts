import juice from 'juice';

// Configuration for juice CSS inliner
const JUICE_OPTIONS = {
  // Preserve important declarations
  preserveImportant: true,
  // Remove style tags after inlining
  removeStyleTags: true,
  // Preserve media queries for responsive design
  preserveMediaQueries: true,
  // Preserve font face declarations
  preserveFontFaces: true,
  // Web resources options
  webResources: {
    // Don't fetch external resources
    images: false,
    svgs: false,
    scripts: false,
    links: false,
  },
  // Preserve pseudo selectors like :hover (though limited email support)
  preservePseudos: true,
};

/**
 * Inline CSS styles for email compatibility
 * @param html - HTML string with CSS styles
 * @returns HTML string with inlined CSS
 */
export const inlineCSS = async (html: string): Promise<string> => {
  try {
    // Use juice to inline CSS
    const inlinedHtml = juice(html, JUICE_OPTIONS);
    
    // Additional post-processing for email compatibility
    return postProcessHTML(inlinedHtml);
  } catch (error) {
    console.error('CSS inlining failed:', error);
    // Return original HTML if inlining fails
    return html;
  }
};

/**
 * Post-process HTML for better email client compatibility
 * @param html - HTML string with inlined CSS
 * @returns Processed HTML string
 */
const postProcessHTML = (html: string): string => {
  let processedHtml = html;

  // Ensure all images have proper attributes for Outlook
  processedHtml = processedHtml.replace(
    /<img([^>]*?)>/gi,
    (match, attributes) => {
      // Add border="0" if not present
      if (!attributes.includes('border=')) {
        attributes += ' border="0"';
      }
      // Add style="display: block;" if not present for better rendering
      if (!attributes.includes('style=') || !attributes.includes('display:')) {
        const existingStyle = attributes.match(/style="([^"]*)"/);
        if (existingStyle) {
          const newStyle = existingStyle[1] + '; display: block;';
          attributes = attributes.replace(existingStyle[0], `style="${newStyle}"`);
        } else {
          attributes += ' style="display: block;"';
        }
      }
      return `<img${attributes}>`;
    }
  );

  // Ensure all tables have proper attributes for Outlook
  processedHtml = processedHtml.replace(
    /<table([^>]*?)>/gi,
    (match, attributes) => {
      // Add cellspacing="0" if not present
      if (!attributes.includes('cellspacing=')) {
        attributes += ' cellspacing="0"';
      }
      // Add cellpadding="0" if not present
      if (!attributes.includes('cellpadding=')) {
        attributes += ' cellpadding="0"';
      }
      // Add border="0" if not present
      if (!attributes.includes('border=')) {
        attributes += ' border="0"';
      }
      return `<table${attributes}>`;
    }
  );

  // Remove any remaining CSS that might cause issues
  processedHtml = processedHtml.replace(
    /style="([^"]*)"/gi,
    (match, styleContent) => {
      // Remove CSS properties that are not well supported in email clients
      const cleanedStyle = styleContent
        // Remove flexbox properties
        .replace(/display:\s*flex[^;]*/gi, '')
        .replace(/flex[^:]*:[^;]*/gi, '')
        // Remove grid properties
        .replace(/display:\s*grid[^;]*/gi, '')
        .replace(/grid[^:]*:[^;]*/gi, '')
        // Remove transform properties (limited support)
        .replace(/transform[^:]*:[^;]*/gi, '')
        // Remove box-shadow (limited support)
        .replace(/box-shadow[^:]*:[^;]*/gi, '')
        // Clean up multiple semicolons and spaces
        .replace(/;+/g, ';')
        .replace(/;\s*;/g, ';')
        .replace(/^;|;$/g, '')
        .trim();

      return cleanedStyle ? `style="${cleanedStyle}"` : '';
    }
  );

  // Remove empty style attributes
  processedHtml = processedHtml.replace(/\s*style=""\s*/gi, ' ');

  // Ensure proper DOCTYPE for email clients
  if (!processedHtml.includes('DOCTYPE')) {
    processedHtml = `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">\n${processedHtml}`;
  }

  return processedHtml;
};

/**
 * Validate HTML for common email client issues
 * @param html - HTML string to validate
 * @returns Array of validation warnings
 */
export const validateEmailHTML = (html: string): string[] => {
  const warnings: string[] = [];

  // Check for unsupported CSS properties
  if (html.includes('display: flex') || html.includes('display:flex')) {
    warnings.push('Flexbox is not supported in most email clients');
  }

  if (html.includes('display: grid') || html.includes('display:grid')) {
    warnings.push('CSS Grid is not supported in email clients');
  }

  if (html.includes('position: absolute') || html.includes('position:absolute')) {
    warnings.push('Absolute positioning has limited support in email clients');
  }

  if (html.includes('transform:') || html.includes('transform ')) {
    warnings.push('CSS transforms are not supported in most email clients');
  }

  // Check for missing alt attributes on images
  const imgTags = html.match(/<img[^>]*>/gi) || [];
  imgTags.forEach((img: string, index: number) => {
    if (!img.includes('alt=')) {
      warnings.push(`Image ${index + 1} is missing alt attribute`);
    }
  });

  // Check for external stylesheets (should be avoided)
  if (html.includes('<link') && html.includes('stylesheet')) {
    warnings.push('External stylesheets may not load in email clients');
  }

  // Check for JavaScript (not supported)
  if (html.includes('<script') || html.includes('javascript:')) {
    warnings.push('JavaScript is not supported in email clients');
  }

  // Check for form elements (limited support)
  if (html.includes('<form') || html.includes('<input') || html.includes('<button')) {
    warnings.push('Form elements have limited support in email clients');
  }

  return warnings;
};
