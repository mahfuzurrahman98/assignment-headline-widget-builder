import type { HeadlineConfig, ColorPalette } from "@/types";
import type { PreviewMode } from "@/utils/enums";

export interface HistoryState {
    config: HeadlineConfig;
    timestamp: number;
    action: string;
}

export interface AppStore {
    // Main config state
    config: HeadlineConfig;

    // History for undo/redo
    history: HistoryState[];
    historyIndex: number;

    // UI state
    previewMode: PreviewMode;

    // Color management
    colorPalettes: ColorPalette[];
    recentColors: string[];

    // Actions
    updateConfig: (updates: Partial<HeadlineConfig>, action?: string) => void;
    updateText: (text: string) => void;

    // History actions
    undo: () => void;
    redo: () => void;
    resetConfig: () => void;
    loadConfig: (config: HeadlineConfig) => void;

    // UI actions
    setPreviewMode: (mode: PreviewMode) => void;

    // Color management actions
    addRecentColor: (color: string) => void;
    addColorPalette: (palette: ColorPalette) => void;
    removeColorPalette: (id: string) => void;
}
