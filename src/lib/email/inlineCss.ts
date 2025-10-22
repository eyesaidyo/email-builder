export const inlineCss = (html: string): string => {
  // Simple CSS inlining - in a real implementation you'd use a library like juice
  // This is a basic implementation for demonstration
  return html.replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, (match, css) => {
    // Extract CSS rules and inline them
    const rules = css.match(/[^{]+\{[^}]+\}/g) || [];
    let inlinedHtml = html.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');
    
    rules.forEach(rule => {
      const [selector, declarations] = rule.split('{');
      const cleanSelector = selector.trim();
      const cleanDeclarations = declarations.replace('}', '').trim();
      
      // Apply to matching elements
      const elements = inlinedHtml.match(new RegExp(`<[^>]*class=["']?${cleanSelector.replace('.', '')}["']?[^>]*>`, 'gi'));
      if (elements) {
        elements.forEach(element => {
          const newElement = element.replace(/>$/, ` style="${cleanDeclarations}">`);
          inlinedHtml = inlinedHtml.replace(element, newElement);
        });
      }
    });
    
    return inlinedHtml;
  });
};

