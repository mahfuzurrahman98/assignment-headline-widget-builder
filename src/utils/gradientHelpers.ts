import type { GradientConfig } from "@/types";
import type { CSSProperties } from "react";

const getGradientDirection = (
    direction: GradientConfig["direction"]
): string => {
    const directions = {
        right: "to right",
        left: "to left",
        down: "to bottom",
        up: "to top",
    };
    return directions[direction];
};

export const generateGradientStyle = (gradient: GradientConfig): string => {
    const direction = getGradientDirection(gradient.direction);
    return `linear-gradient(${direction}, ${gradient.colors.join(", ")}) text`;
};

export const generateTextStyle = (gradient: GradientConfig): CSSProperties => {
    const gradientStyle = generateGradientStyle(gradient);
    return {
        background: gradientStyle,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        color: "transparent", // Fallback for browsers that don't support background-clip
        backgroundImage: gradientStyle.replace(
            "linear-gradient",
            "linear-gradient"
        ),
    };
};
