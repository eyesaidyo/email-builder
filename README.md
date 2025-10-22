# 📧 Email Builder - Unlayer-style Editor for Sendy

A modern, drag-and-drop email builder built with React and TypeScript. Designed as a drop-in replacement for GrapesJS in Sendy, with an Unlayer-inspired interface.

## ✨ Features

- **🎨 Drag & Drop Interface** - Intuitive block-based email building
- **📱 Responsive Design** - Desktop and mobile preview modes
- **🔧 Email-Safe Output** - Table-based HTML with inlined CSS
- **🖼️ Rich Blocks** - Text, images, buttons, sections, columns, dividers, spacers, social icons, and custom HTML
- **↩️ Undo/Redo** - Full history management
- **🔗 Embed API** - PostMessage integration for iframe embedding
- **💾 Export/Import** - JSON design format and HTML export
- **📧 Email Client Compatible** - Outlook, Gmail, Apple Mail support

## 🚀 Quick Start

### Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Integration with Sendy

1. **Deploy the email builder** to your server
2. **Replace GrapesJS iframe** in Sendy with:

```html
<iframe 
    id="email-editor" 
    src="https://your-domain.com/email-builder/"
    style="width: 100%; height: 600px; border: none;"
    title="Email Builder">
</iframe>
```

3. **Add JavaScript integration** (see demo for full example):

```javascript
const iframe = document.getElementById('email-editor');
const targetOrigin = 'https://your-domain.com';

// Listen for messages from editor
window.addEventListener('message', (event) => {
    if (event.origin !== targetOrigin) return;
    
    const { type, payload } = event.data || {};
    
    if (type === 'EXPORT_HTML_RESULT') {
        // Save exported HTML to Sendy
        document.getElementById('email-html-field').value = payload.html;
    }
});

// Export email when saving campaign
function exportEmail() {
    iframe.contentWindow.postMessage({
        type: 'EXPORT_HTML',
        requestId: 'export-' + Date.now()
    }, targetOrigin);
}
```

## 🎯 Demo

Open `public/sendy-integration-demo.html` in your browser to see a live integration example.

## 📋 Available Blocks

| Block Type | Description | Email Safe |
|------------|-------------|------------|
| **Section** | Container for organizing content | ✅ |
| **Column** | Multi-column layouts | ✅ |
| **Text** | Rich text with basic formatting | ✅ |
| **Image** | Images with optional links | ✅ |
| **Button** | Call-to-action buttons (VML for Outlook) | ✅ |
| **Divider** | Horizontal line separators | ✅ |
| **Spacer** | Empty space for layout | ✅ |
| **Social** | Social media icon links | ✅ |
| **HTML** | Custom HTML code | ⚠️ |

## 🔌 Embed API

### Message Types

- `EDITOR_READY` - Editor has loaded
- `SET_DESIGN` - Load a design into the editor
- `GET_DESIGN` - Retrieve current design
- `EXPORT_HTML` - Export email-ready HTML
- `SAVE_TEMPLATE` - Save current design as template

### Configuration

```javascript
// Embed with custom configuration
const embedAPI = new EmbedAPI({
    allowedOrigins: ['https://your-sendy-domain.com'],
    features: {
        showTopbar: true,
        showBlockLibrary: true,
        showInspector: true,
        allowExport: true,
        allowSave: true,
        allowPreview: true,
    }
});
```

## 🏗️ Architecture

```
src/
├── components/          # React components
│   ├── BlockLibrary.tsx    # Draggable block palette
│   ├── Canvas.tsx          # Main editing canvas
│   ├── BlockRenderer.tsx   # Block display logic
│   └── Topbar.tsx          # Editor controls
├── hooks/              # React hooks
│   └── useEditorState.ts   # State management
├── types/              # TypeScript definitions
│   └── schema.ts           # Email design schema
├── utils/              # Utilities
│   ├── defaults.ts         # Default values & factories
│   ├── emailRenderer.ts    # HTML generation
│   ├── cssInliner.ts       # CSS inlining with juice
│   └── embedApi.ts         # PostMessage API
└── App.tsx             # Main application
```

## 🎨 Design Schema

The editor uses a JSON schema to represent email designs:

```typescript
interface EmailDesign {
  id: string;
  name: string;
  body: {
    backgroundColor: string;
    fontFamily: string;
    children: Block[];
  };
  globalStyles: {
    fonts: string[];
    colors: string[];
    spacing: { small: number; medium: number; large: number; };
  };
}
```

## 📧 Email Compatibility

- **HTML Structure**: Table-based layout for maximum compatibility
- **CSS Inlining**: All styles inlined using `juice`
- **Outlook Support**: VML fallbacks for buttons and rounded corners
- **Mobile Responsive**: Media queries for mobile stacking
- **Image Handling**: Proper width/height attributes and alt text
- **Font Safety**: Web-safe font stack with fallbacks

## 🔧 Development

### Adding New Blocks

1. **Define the block type** in `src/types/schema.ts`
2. **Create factory function** in `src/utils/defaults.ts`
3. **Add rendering logic** in `src/components/BlockRenderer.tsx`
4. **Add HTML export** in `src/utils/emailRenderer.ts`
5. **Add to block library** in `src/components/BlockLibrary.tsx`

### Customizing Styles

The editor uses Tailwind CSS for the interface. Email output uses inline styles for compatibility.

## 🚧 Roadmap

- [ ] **Property Inspector** - Visual editing of block properties
- [ ] **Template Gallery** - Pre-built email templates
- [ ] **Advanced Blocks** - Menu, carousel, countdown timer
- [ ] **Theme System** - Brand color and font management
- [ ] **Merge Tags UI** - Visual merge tag insertion
- [ ] **A/B Testing** - Multiple design variants
- [ ] **Real-time Collaboration** - Multi-user editing

## 📄 License

MIT License - feel free to use in your projects!

## 🤝 Contributing

Contributions welcome! Please read the contributing guidelines and submit pull requests.

---

**Built with ❤️ for the email marketing community**