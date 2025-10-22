export class HistoryManager {
  private history: any[] = [];
  private currentIndex: number = -1;
  private maxHistorySize: number = 50;

  constructor(initialState: any) {
    this.pushState(initialState, 'Initial');
  }

  pushState(state: any, action: string) {
    // Remove any states after current index
    this.history = this.history.slice(0, this.currentIndex + 1);
    
    // Add new state
    this.history.push({ state, action, timestamp: Date.now() });
    this.currentIndex = this.history.length - 1;
    
    // Limit history size
    if (this.history.length > this.maxHistorySize) {
      this.history.shift();
      this.currentIndex--;
    }
  }

  undo(): any | null {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      return this.history[this.currentIndex].state;
    }
    return null;
  }

  redo(): any | null {
    if (this.currentIndex < this.history.length - 1) {
      this.currentIndex++;
      return this.history[this.currentIndex].state;
    }
    return null;
  }

  getHistoryInfo() {
    return {
      canUndo: this.currentIndex > 0,
      canRedo: this.currentIndex < this.history.length - 1,
      currentIndex: this.currentIndex,
      totalStates: this.history.length
    };
  }
}

