import type { HeadlineConfig } from "@/types";
import type { PreviewMode } from "@/utils/enums";
import type { ComponentType, ReactNode } from "react";

export interface SectionProps {
    title: string;
    icon: ComponentType<{ className?: string }>;
    children: ReactNode;
    defaultExpanded?: boolean;
}

export interface EffectsEditorComponentProps {
    config: HeadlineConfig;
}

export interface ExportPanelComponentProps {
    config: HeadlineConfig;
}

export interface TextColorEditorComponentProps {
    config: HeadlineConfig;
}

export interface TypographyEditorComponentProps {
    config: HeadlineConfig;
    onUpdate: (updates: Partial<HeadlineConfig>) => void;
}
export interface ColorPickerProps {
    color: string;
    onChange: (color: string) => void;
    label?: string;
    className?: string;
    disabled?: boolean;
}

export interface EditorPanelComponentProps {
    selectedWordIndex?: number | null;
    tempWordStyles?: {
        [wordIndex: number]: {
            fontWeight?: number;
            color?: string;
            backgroundColor?: string;
            borderColor?: string;
            borderWidth?: number;
            padding?: number;
        };
    };
    onWordStyleUpdate?: (wordIndex: number, style: any) => void;
    onWordSelect?: (wordIndex: number | null) => void;
    onClearAllWordStyles?: () => void;
}

export interface HeadlinePreviewComponentProps {
    config: HeadlineConfig;
    previewMode: PreviewMode;
    selectedWordIndex?: number | null;
    tempWordStyles?: {
        [wordIndex: number]: {
            fontWeight?: number;
            color?: string;
            backgroundColor?: string;
            borderColor?: string;
            borderWidth?: number;
            padding?: number;
        };
    };
    onWordSelect?: (wordIndex: number | null) => void;
}
