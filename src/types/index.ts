import type { HistoryState } from "@/types/appstore-interfaces";
import {
    PreviewMode,
    GradientDirection,
    EntranceAnimationType,
    UpdateAnimationType,
    AnimationEasing,
    ColorMode,
    TextAlign,
    CaseTransform,
} from "@/utils/enums";

export interface GradientConfig {
    enabled: boolean;
    direction: GradientDirection;
    startColor: string;
    endColor: string;
    colors: string[];
}

export interface TextShadow {
    enabled: boolean;
    blur: number;
    offsetX: number;
    offsetY: number;
    color: string;
}

export interface BackgroundOptions {
    enabled: boolean;
    color: string;
    opacity: number;
    padding: number;
}

export interface AnimationConfig {
    enabled: boolean;
    entrance: {
        enabled: boolean;
        type: EntranceAnimationType;
        duration: number;
        delay: number;
    };
    hover: {
        enabled: boolean;
        scale: number;
        shadowIntensity: number;
        duration: number;
    };
    update: {
        enabled: boolean;
        type: UpdateAnimationType;
        duration: number;
        easing: AnimationEasing;
    };
}

export interface HeadlineConfig {
    text: string;
    fontSize: number;
    fontFamily: string;
    fontWeight: number;
    color: string;
    colorMode: ColorMode;
    gradient: GradientConfig;
    textShadow: TextShadow;
    textAlign: TextAlign;
    caseTransform: CaseTransform;
    letterSpacing: number;
    lineHeight: number;
    backgroundOptions: BackgroundOptions;
    animations: AnimationConfig;
}

export interface ColorPalette {
    id: string;
    name: string;
    colors: string[];
}

export interface AppState {
    config: HeadlineConfig;
    history: HistoryState[];
    historyIndex: number;
    colorPalettes: ColorPalette[];
    recentColors: string[];
    previewMode: PreviewMode;
}
