import React, { useState, useRef, useEffect } from 'react';
import { SocialIcon } from './SocialIcon';

interface BlockRendererProps {
  block: any;
  isSelected: boolean;
  onSelect: (e?: React.MouseEvent) => void;
  onUpdate: (updates: any) => void;
  onDelete: () => void;
  onDuplicate: () => void;
  getUploadUrl?: (file: File) => Promise<{ url: string; src?: string }>;
}

export const BlockRenderer: React.FC<BlockRendererProps> = ({
  block,
  isSelected,
  onSelect,
  onUpdate,
  onDelete,
  onDuplicate,
  getUploadUrl
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState('');
  const [isHover, setIsHover] = useState(false);
  const editRef = useRef<HTMLTextAreaElement>(null);
  
  // Handle inline editing for text blocks
  const handleDoubleClick = () => {
    if (block.type === 'text') {
      setIsEditing(true);
      setEditValue(block.content);
    }
  };
  
  const handleEditSubmit = () => {
    if (editValue !== block.content) {
      onUpdate({ content: editValue });
    }
    setIsEditing(false);
  };
  
  const handleEditCancel = () => {
    setEditValue(block.content);
    setIsEditing(false);
  };
  
  useEffect(() => {
    if (isEditing && editRef.current) {
      editRef.current.focus();
      editRef.current.select();
    }
  }, [isEditing]);
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleEditSubmit();
    } else if (e.key === 'Escape') {
      handleEditCancel();
    }
  };
  
  const handleImageUpload = async (file: File) => {
    if (getUploadUrl) {
      try {
        const { url, src } = await getUploadUrl(file);
        onUpdate({ src: src || url });
      } catch (error) {
        console.error('Image upload failed:', error);
        alert('Image upload failed');
      }
    } else {
      const reader = new FileReader();
      reader.onload = (e) => {
        onUpdate({ src: e.target?.result });
      };
      reader.readAsDataURL(file);
    }
  };
  
  const getBlockStyle = () => {
    const style = block.style || {};
    return {
      backgroundColor: style.backgroundColor,
      color: style.color,
      fontSize: style.fontSize,
      fontFamily: style.fontFamily,
      fontWeight: style.fontWeight,
      textAlign: style.textAlign,
      padding: style.padding,
      margin: style.margin,
      border: style.border,
      borderRadius: style.borderRadius,
      width: style.width,
      height: style.height,
      lineHeight: style.lineHeight,
      textDecoration: style.textDecoration
    };
  };

  const renderBlockContent = () => {
    const blockStyle = getBlockStyle();
    
    switch (block.type) {
      case 'text':
        if (isEditing) {
          return (
            <textarea
              ref={editRef}
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleEditSubmit}
              onKeyDown={handleKeyDown}
              style={{
                ...blockStyle,
                width: '100%',
                minHeight: '60px',
                border: '2px solid #007bff',
                borderRadius: '4px',
                resize: 'vertical',
                fontFamily: 'inherit'
              }}
            />
          );
        }
        return (
          <div
            style={blockStyle}
            dangerouslySetInnerHTML={{ __html: block.content }}
          />
        );

      case 'image':
        return (
          <div style={{ textAlign: blockStyle.textAlign || 'left' }}>
            {block.href ? (
              <a href={block.href} style={{ textDecoration: 'none' }}>
                <img
                  src={block.src}
                  alt={block.alt || 'Image'}
                  style={{
                    ...blockStyle,
                    maxWidth: '100%',
                    height: 'auto',
                    display: 'block'
                  }}
                />
              </a>
            ) : (
              <img
                src={block.src}
                alt={block.alt || 'Image'}
              style={{
                  ...blockStyle,
                maxWidth: '100%',
                  height: 'auto',
                  display: 'block'
              }}
            />
            )}
          </div>
        );

      case 'button':
        return (
          <div style={{ textAlign: blockStyle.textAlign || 'center' }}>
            <a
              href={block.href}
              style={{
                ...blockStyle,
                display: 'inline-block',
                textDecoration: 'none',
                cursor: 'pointer'
              }}
            >
              {block.text}
            </a>
          </div>
        );

      case 'divider':
        return (
          <hr
            style={{
              ...blockStyle,
              border: 'none',
              borderTop: `${(blockStyle as any).borderWidth || '1px'} ${(blockStyle as any).borderStyle || 'solid'} ${(blockStyle as any).color || '#cccccc'}`,
              width: '100%'
            }}
          />
        );

      case 'spacer':
        return (
          <div
            style={{
              height: block.height,
              lineHeight: block.height,
              fontSize: '1px'
            }}
          >
            &nbsp;
          </div>
        );

      case 'social':
        return (
          <div style={blockStyle}>
            {(block.links || []).map((link: any, index: number) => (
              <a
                key={index}
                href={link.url}
                style={{
                  textDecoration: 'none',
                  marginRight: (blockStyle as any).iconSpacing || '10px',
                  display: 'inline-block'
                }}
              >
                <SocialIcon
                  platform={link.platform}
                  size={(blockStyle as any).iconSize || '24px'}
                />
              </a>
            ))}
          </div>
        );

      case 'html':
        return (
          <div
            style={blockStyle}
            dangerouslySetInnerHTML={{ __html: block.content }}
          />
        );

      default:
        return (
          <div style={{ ...blockStyle, color: '#999', fontStyle: 'italic' }}>
            Unknown block type: {block.type}
          </div>
        );
    }
  };

  return (
    <div
      onClick={onSelect}
      onDoubleClick={handleDoubleClick}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      style={{
        position: 'relative',
        margin: '4px 0',
        cursor: 'pointer',
        outline: isSelected ? '2px solid #2563eb' : isHover ? '2px solid #93c5fd' : '1px solid transparent',
        outlineOffset: '2px',
        transition: 'outline 0.15s ease'
      }}
    >
      {/* Block Content */}
      {renderBlockContent()}

      {/* Hover pill like Unlayer */}
      {isHover && !isEditing && (
        <div
          style={{
            position: 'absolute',
            top: '-20px',
            right: '8px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            backgroundColor: '#e0f2fe',
            color: '#075985',
            border: '1px solid #7dd3fc',
            borderRadius: '12px',
            padding: '2px 8px',
            fontSize: '11px',
            fontWeight: 600
          }}
        >
          <span>Content</span>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onDuplicate();
            }}
            title="Add another"
            style={{
              width: 18,
              height: 18,
              borderRadius: 9,
              border: '1px solid #7dd3fc',
              background: '#0ea5e9',
              color: 'white',
              lineHeight: '16px',
              fontSize: 12,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            +
          </button>
        </div>
      )}
      
      {/* Selection Toolbar */}
      {isSelected && !isEditing && (
        <div
          style={{
            position: 'absolute',
            top: '-35px',
            right: '0',
            display: 'flex',
            gap: '4px',
            backgroundColor: '#007bff',
            borderRadius: '4px',
            padding: '4px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
            zIndex: 10
          }}
        >
          {block.type === 'image' && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                const input = document.createElement('input');
                input.type = 'file';
                input.accept = 'image/*';
                input.onchange = (e) => {
                  const file = (e.target as HTMLInputElement).files?.[0];
                  if (file) handleImageUpload(file);
                };
                input.click();
              }}
              style={{
                background: 'none',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                padding: '4px 8px',
                borderRadius: '2px',
                fontSize: '12px'
              }}
              title="Change Image"
            >
              📷
            </button>
          )}
          
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onDuplicate();
            }}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              padding: '4px 8px',
              borderRadius: '2px',
              fontSize: '12px'
            }}
            title="Duplicate"
          >
            📋
          </button>
          
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onDelete();
            }}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              padding: '4px 8px',
              borderRadius: '2px',
              fontSize: '12px'
            }}
            title="Delete"
          >
            🗑️
          </button>
        </div>
      )}
    </div>
  );
};