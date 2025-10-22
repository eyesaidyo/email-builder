import { EmailDesign } from '../types/schema';

// Message types for postMessage communication
export interface EmbedMessage {
  type: string;
  payload?: any;
  requestId?: string;
}

export interface EmbedResponse {
  type: string;
  payload?: any;
  requestId?: string;
  success: boolean;
  error?: string;
}

// Supported message types
export const MESSAGE_TYPES = {
  // Editor lifecycle
  EDITOR_READY: 'EDITOR_READY',
  
  // Design management
  SET_DESIGN: 'SET_DESIGN',
  GET_DESIGN: 'GET_DESIGN',
  GET_DESIGN_RESULT: 'GET_DESIGN_RESULT',
  
  // Export functionality
  EXPORT_HTML: 'EXPORT_HTML',
  EXPORT_HTML_RESULT: 'EXPORT_HTML_RESULT',
  
  // Template management
  SAVE_TEMPLATE: 'SAVE_TEMPLATE',
  SAVE_TEMPLATE_RESULT: 'SAVE_TEMPLATE_RESULT',
  LOAD_TEMPLATE: 'LOAD_TEMPLATE',
  
  // Preview
  PREVIEW_EMAIL: 'PREVIEW_EMAIL',
  
  // Error handling
  ERROR: 'ERROR',
} as const;

export type MessageType = typeof MESSAGE_TYPES[keyof typeof MESSAGE_TYPES];

// Configuration for embed mode
export interface EmbedConfig {
  allowedOrigins: string[];
  sessionToken?: string;
  features?: {
    showTopbar?: boolean;
    showBlockLibrary?: boolean;
    showInspector?: boolean;
    allowExport?: boolean;
    allowSave?: boolean;
    allowPreview?: boolean;
  };
}

// Default embed configuration
export const DEFAULT_EMBED_CONFIG: EmbedConfig = {
  allowedOrigins: ['*'], // In production, specify exact origins
  features: {
    showTopbar: true,
    showBlockLibrary: true,
    showInspector: true,
    allowExport: true,
    allowSave: true,
    allowPreview: true,
  },
};

/**
 * Embed API class for handling postMessage communication
 */
export class EmbedAPI {
  private config: EmbedConfig;
  private isEmbedMode: boolean;
  private parentOrigin: string | null = null;
  private messageHandlers: Map<MessageType, (payload: any, requestId?: string) => Promise<any> | any> = new Map();

  constructor(config: Partial<EmbedConfig> = {}) {
    this.config = { ...DEFAULT_EMBED_CONFIG, ...config };
    this.isEmbedMode = this.detectEmbedMode();
    
    if (this.isEmbedMode && typeof window !== 'undefined') {
      this.setupMessageListener();
      this.notifyReady();
    }
  }

  /**
   * Detect if running in embed mode (iframe)
   */
  private detectEmbedMode(): boolean {
    if (typeof window === 'undefined') {
      return false; // Server-side rendering
    }
    
    try {
      return window.self !== window.top;
    } catch (e) {
      return true; // Assume embed mode if we can't access parent
    }
  }

  /**
   * Setup message listener for postMessage communication
   */
  private setupMessageListener(): void {
    if (typeof window !== 'undefined') {
      window.addEventListener('message', this.handleMessage.bind(this));
    }
  }

  /**
   * Handle incoming messages from parent window
   */
  private async handleMessage(event: MessageEvent): Promise<void> {
    // Validate origin if specified
    if (this.config.allowedOrigins && !this.config.allowedOrigins.includes('*')) {
      if (!this.config.allowedOrigins.includes(event.origin)) {
        console.warn('Message from unauthorized origin:', event.origin);
        return;
      }
    }

    // Store parent origin for responses
    if (!this.parentOrigin) {
      this.parentOrigin = event.origin;
    }

    try {
      const message: EmbedMessage = event.data;
      
      if (!message || typeof message.type !== 'string') {
        return; // Ignore invalid messages
      }

      const handler = this.messageHandlers.get(message.type as MessageType);
      
      if (handler) {
        try {
          const result = await handler(message.payload, message.requestId);
          
          // Send response if requestId is provided
          if (message.requestId) {
            this.sendResponse(message.type + '_RESULT', result, message.requestId, true);
          }
        } catch (error) {
          console.error('Message handler error:', error);
          
          if (message.requestId) {
            this.sendResponse(MESSAGE_TYPES.ERROR, {
              originalType: message.type,
              error: error instanceof Error ? error.message : 'Unknown error'
            }, message.requestId, false);
          }
        }
      } else {
        console.warn('No handler for message type:', message.type);
      }
    } catch (error) {
      console.error('Error handling message:', error);
    }
  }

  /**
   * Send message to parent window
   */
  private sendMessage(type: string, payload?: any, requestId?: string): void {
    if (!this.isEmbedMode || !this.parentOrigin || typeof window === 'undefined') {
      return;
    }

    const message: EmbedMessage = {
      type,
      payload,
      requestId,
    };

    window.parent.postMessage(message, this.parentOrigin);
  }

  /**
   * Send response message to parent window
   */
  private sendResponse(type: string, payload: any, requestId: string, success: boolean): void {
    const response: EmbedResponse = {
      type,
      payload,
      requestId,
      success,
    };

    if (!success && payload?.error) {
      response.error = payload.error;
    }

    this.sendMessage(type, response, requestId);
  }

  /**
   * Notify parent that editor is ready
   */
  private notifyReady(): void {
    this.sendMessage(MESSAGE_TYPES.EDITOR_READY, {
      config: this.config,
      version: '1.0.0',
    });
  }

  /**
   * Register message handler
   */
  public onMessage(type: MessageType, handler: (payload: any, requestId?: string) => Promise<any> | any): void {
    this.messageHandlers.set(type, handler);
  }

  /**
   * Send design data to parent
   */
  public sendDesign(design: EmailDesign): void {
    this.sendMessage(MESSAGE_TYPES.GET_DESIGN_RESULT, design);
  }

  /**
   * Send export result to parent
   */
  public sendExportResult(html: string, metadata?: any): void {
    this.sendMessage(MESSAGE_TYPES.EXPORT_HTML_RESULT, {
      html,
      metadata: {
        ...metadata,
        exportedAt: new Date().toISOString(),
        version: '1.0.0',
      },
    });
  }

  /**
   * Send save result to parent
   */
  public sendSaveResult(success: boolean, templateId?: string, error?: string): void {
    this.sendMessage(MESSAGE_TYPES.SAVE_TEMPLATE_RESULT, {
      success,
      templateId,
      error,
      savedAt: new Date().toISOString(),
    });
  }

  /**
   * Check if feature is enabled
   */
  public isFeatureEnabled(feature: keyof NonNullable<EmbedConfig['features']>): boolean {
    return this.config.features?.[feature] ?? true;
  }

  /**
   * Check if running in embed mode
   */
  public get embedMode(): boolean {
    return this.isEmbedMode;
  }

  /**
   * Get embed configuration
   */
  public get embedConfig(): EmbedConfig {
    return this.config;
  }
}

/**
 * Hook for using embed API in React components
 */
export const useEmbedAPI = (config?: Partial<EmbedConfig>) => {
  // Import React dynamically to avoid issues
  const { useState } = require('react');
  const [embedAPI] = useState(() => new EmbedAPI(config));
  
  return embedAPI;
};

// For non-React usage
export const createEmbedAPI = (config?: Partial<EmbedConfig>) => {
  return new EmbedAPI(config);
};
