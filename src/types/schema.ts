// Email design schema types
export interface EmailDesign {
  id: string;
  name: string;
  body: EmailBody;
  globalStyles: GlobalStyles;
  version: string;
}

export interface EmailBody {
  backgroundColor: string;
  fontFamily: string;
  children: Block[];
}

export interface GlobalStyles {
  fonts: string[];
  colors: string[];
  spacing: {
    small: number;
    medium: number;
    large: number;
  };
}

// Base block interface
export interface BaseBlock {
  id: string;
  type: BlockType;
  styles: BlockStyles;
  children?: Block[];
}

export type BlockType = 
  | 'section'
  | 'column'
  | 'text'
  | 'image'
  | 'button'
  | 'divider'
  | 'spacer'
  | 'social'
  | 'html';

export interface BlockStyles {
  backgroundColor?: string;
  padding?: Spacing;
  margin?: Spacing;
  border?: Border;
  borderRadius?: number;
  textAlign?: 'left' | 'center' | 'right';
}

export interface Spacing {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface Border {
  width: number;
  style: 'solid' | 'dashed' | 'dotted';
  color: string;
}

// Specific block types
export interface SectionBlock extends BaseBlock {
  type: 'section';
  settings: {
    fullWidth: boolean;
    maxWidth: number;
    columnsGap: number;
  };
}

export interface ColumnBlock extends BaseBlock {
  type: 'column';
  settings: {
    width: number; // percentage
    mobileStack: boolean;
  };
}

export interface TextBlock extends BaseBlock {
  type: 'text';
  content: string;
  settings: {
    fontSize: number;
    fontWeight: 'normal' | 'bold';
    color: string;
    lineHeight: number;
    linkColor: string;
  };
}

export interface ImageBlock extends BaseBlock {
  type: 'image';
  settings: {
    src: string;
    alt: string;
    width: number;
    height?: number;
    autoWidth: boolean;
    linkUrl?: string;
  };
}

export interface ButtonBlock extends BaseBlock {
  type: 'button';
  content: string;
  settings: {
    linkUrl: string;
    backgroundColor: string;
    textColor: string;
    fontSize: number;
    fontWeight: 'normal' | 'bold';
    borderRadius: number;
    padding: Spacing;
    fullWidth: boolean;
  };
}

export interface DividerBlock extends BaseBlock {
  type: 'divider';
  settings: {
    width: number; // percentage
    height: number;
    color: string;
    style: 'solid' | 'dashed' | 'dotted';
  };
}

export interface SpacerBlock extends BaseBlock {
  type: 'spacer';
  settings: {
    height: number;
  };
}

export interface SocialBlock extends BaseBlock {
  type: 'social';
  settings: {
    icons: SocialIcon[];
    iconSize: number;
    spacing: number;
  };
}

export interface SocialIcon {
  platform: 'facebook' | 'twitter' | 'instagram' | 'linkedin' | 'youtube';
  url: string;
}

export interface HtmlBlock extends BaseBlock {
  type: 'html';
  content: string;
}

// Union type for all blocks
export type Block = 
  | SectionBlock
  | ColumnBlock
  | TextBlock
  | ImageBlock
  | ButtonBlock
  | DividerBlock
  | SpacerBlock
  | SocialBlock
  | HtmlBlock;

// Editor state types
export interface EditorState {
  design: EmailDesign;
  selectedBlockId: string | null;
  previewMode: 'desktop' | 'mobile';
  isDragging: boolean;
  history: EmailDesign[];
  historyIndex: number;
}

// Drag and drop types
export interface DragItem {
  type: 'NEW_BLOCK' | 'EXISTING_BLOCK';
  blockType?: BlockType;
  blockId?: string;
}

export interface DropZone {
  parentId: string;
  index: number;
}

