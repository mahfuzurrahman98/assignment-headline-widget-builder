import type { HeadlineConfig } from "@/types";
import {
    ColorMode,
    GradientDirection,
    TextAlign,
    CaseTransform,
    EntranceAnimationType,
    UpdateAnimationType,
    AnimationEasing,
} from "@/utils/enums";

export const DEFAULT_CONFIG: HeadlineConfig = {
    text: "Your Awesome Headline",
    fontSize: 48,
    fontFamily: "Inter",
    fontWeight: 700,
    color: "#1f2937",
    colorMode: ColorMode.SOLID,
    gradient: {
        enabled: true,
        direction: GradientDirection.RIGHT,
        startColor: "#3b82f6",
        endColor: "#8b5cf6",
        colors: ["#3b82f6", "#8b5cf6"],
    },
    textShadow: {
        enabled: false,
        blur: 4,
        offsetX: 2,
        offsetY: 2,
        color: "#00000040",
    },
    textAlign: TextAlign.CENTER,
    caseTransform: CaseTransform.NONE,
    letterSpacing: 0,
    lineHeight: 1.2,
    backgroundOptions: {
        enabled: false,
        color: "#FFFFFF",
        opacity: 0.9,
        padding: 16,
    },
    animations: {
        enabled: true,
        entrance: {
            enabled: true,
            type: EntranceAnimationType.FADE_IN,
            duration: 0.8,
            delay: 0.2,
        },
        hover: {
            enabled: true,
            scale: 1.05,
            shadowIntensity: 0.3,
            duration: 0.3,
        },
        update: {
            enabled: true,
            type: UpdateAnimationType.BOUNCE,
            duration: 0.4,
            easing: AnimationEasing.EASE_IN_OUT,
        },
    },
};
