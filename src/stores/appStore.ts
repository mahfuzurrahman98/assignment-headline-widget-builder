import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEFAULT_CONFIG } from "@/lib/data/config";
import type { AppStore } from "@/types/appstore-interfaces";
import type { HistoryState } from "@/types/appstore-interfaces";
import { PreviewMode } from "@/utils/enums";

const HISTORY_LIMIT = 50;
const RECENT_COLORS_LIMIT = 20;

export const useAppStore = create<AppStore>()(
    persist(
        (set, get) => ({
            // Initial state
            config: DEFAULT_CONFIG,
            history: [
                {
                    config: DEFAULT_CONFIG,
                    timestamp: Date.now(),
                    action: "Initial",
                },
            ],
            historyIndex: 0,
            previewMode: PreviewMode.DESKTOP,
            colorPalettes: [],
            recentColors: [],

            // Config actions
            updateConfig: (updates, action = "Update") => {
                set((state) => {
                    const newConfig = { ...state.config, ...updates };

                    // Add to history
                    const newHistoryState: HistoryState = {
                        config: newConfig,
                        timestamp: Date.now(),
                        action,
                    };

                    const newHistory = state.history.slice(
                        0,
                        state.historyIndex + 1
                    );
                    newHistory.push(newHistoryState);

                    return {
                        config: newConfig,
                        history: newHistory.slice(-HISTORY_LIMIT),
                        historyIndex: Math.min(
                            state.historyIndex + 1,
                            HISTORY_LIMIT - 1
                        ),
                    };
                });
            },

            updateText: (text) => {
                get().updateConfig({ text }, "Update text");
            },

            // History actions
            undo: () => {
                set((state) => {
                    if (state.historyIndex > 0) {
                        const prevIndex = state.historyIndex - 1;
                        return {
                            historyIndex: prevIndex,
                            config: state.history[prevIndex].config,
                        };
                    }
                    return state;
                });
            },

            redo: () => {
                set((state) => {
                    if (state.historyIndex < state.history.length - 1) {
                        const nextIndex = state.historyIndex + 1;
                        return {
                            historyIndex: nextIndex,
                            config: state.history[nextIndex].config,
                        };
                    }
                    return state;
                });
            },

            resetConfig: () => {
                set((state) => ({
                    config: DEFAULT_CONFIG,
                    history: [
                        {
                            config: DEFAULT_CONFIG,
                            timestamp: Date.now(),
                            action: "Reset",
                        },
                    ],
                    historyIndex: 0,
                    // Keep current preview mode - don't reset it
                    previewMode: state.previewMode,
                    colorPalettes: [],
                    recentColors: [],
                }));

                // Clear localStorage completely
                localStorage.removeItem("headline-widget-store");
            },

            loadConfig: (config) => {
                get().updateConfig(config, "Load config");
            },

            // UI actions
            setPreviewMode: (previewMode) => {
                set({ previewMode });
            },

            // Color management
            addRecentColor: (color) => {
                set((state) => {
                    const newRecentColors = [
                        color,
                        ...state.recentColors.filter((c) => c !== color),
                    ].slice(0, RECENT_COLORS_LIMIT);
                    return { recentColors: newRecentColors };
                });
            },

            addColorPalette: (palette) => {
                set((state) => ({
                    colorPalettes: [...state.colorPalettes, palette],
                }));
            },

            removeColorPalette: (id) => {
                set((state) => ({
                    colorPalettes: state.colorPalettes.filter(
                        (p) => p.id !== id
                    ),
                }));
            },
        }),
        {
            name: "headline-widget-store",
            partialize: (state) => ({
                config: state.config,
                colorPalettes: state.colorPalettes,
                recentColors: state.recentColors,
            }),
        }
    )
);

// Computed selectors
export const useCanUndo = () => useAppStore((state) => state.historyIndex > 0);
export const useCanRedo = () =>
    useAppStore((state) => state.historyIndex < state.history.length - 1);
