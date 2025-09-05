import { generateGradientStyle } from "@/utils/gradientHelpers";
import { type HeadlineConfig } from "@/types";

export const exportToJSON = (config: HeadlineConfig): void => {
    const dataStr = JSON.stringify(config, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "headline-config.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
};

export const generateCSS = (config: HeadlineConfig): string => {
    const {
        fontSize,
        fontFamily,
        fontWeight,
        colorMode,
        color,
        gradient,
        textShadow,
        textAlign,
        caseTransform,
        letterSpacing,
        lineHeight,
        backgroundOptions,
        animations,
    } = config;

    let styles = `
.headline {
  font-size: ${fontSize}px;
  font-family: "${fontFamily}", sans-serif;
  font-weight: ${fontWeight};
  text-align: ${textAlign};
  letter-spacing: ${letterSpacing}px;
  line-height: ${lineHeight};
`;

    if (caseTransform !== "none") {
        if (caseTransform === "sentence") {
            styles += `  text-transform: capitalize;\n`;
        } else {
            styles += `  text-transform: ${caseTransform};\n`;
        }
    }

    if (colorMode === "gradient") {
        const gradientStyle = generateGradientStyle(gradient);
        styles += `  cursor: default;
  user-select: none;
  transition: all 0.3s ease;
  background: ${gradientStyle};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: transparent;
`;
    } else {
        styles += `  cursor: default;
  user-select: none;
  transition: all 0.3s ease;
  color: ${color};
`;
    }

    if (textShadow.enabled) {
        styles += `  text-shadow: ${textShadow.offsetX}px ${textShadow.offsetY}px ${textShadow.blur}px ${textShadow.color};
`;
    }

    if (backgroundOptions.enabled) {
        styles += `  background-color: ${backgroundOptions.color};
  opacity: ${backgroundOptions.opacity};
  padding: ${backgroundOptions.padding}px;
`;
    }

    styles += `}

/* Animation Configuration (GSAP) */
/*
 * This headline was configured with GSAP animations.
 * To use these animations, you'll need to:
 * 1. Install GSAP: npm install gsap
 * 2. Import GSAP and TextPlugin in your JavaScript
 * 3. Apply the animation settings below
 */`;

    if (animations?.enabled) {
        styles += `
/*
Animation Settings:
- Entrance: ${animations.entrance.type} (${animations.entrance.duration}s duration, ${animations.entrance.delay}s delay)`;

        if (animations.hover.enabled) {
            styles += `
- Hover: Scale ${animations.hover.scale}x, Shadow ${animations.hover.shadowIntensity}, Duration ${animations.hover.duration}s`;
        }

        if (animations.update.enabled) {
            styles += `
- Update: ${animations.update.type} (${animations.update.duration}s duration, ${animations.update.easing} easing)`;
        }

        styles += `
*/`;

        // Add basic CSS transitions for hover effects if GSAP hover is enabled
        if (animations.hover.enabled) {
            styles += `

.headline:hover {
  transform: scale(${animations.hover.scale});
  text-shadow: 0px 5px 15px rgba(0,0,0,${animations.hover.shadowIntensity});
  transition: all ${animations.hover.duration}s ease;
}`;
        }
    }

    return styles;
};

export const generateHTML = (config: HeadlineConfig): string => {
    const { text } = config;
    return `<div class="headline">${text}</div>`;
};

export const exportToCSS = (config: HeadlineConfig): void => {
    const css = generateCSS(config);
    const dataBlob = new Blob([css], { type: "text/css" });
    const url = URL.createObjectURL(dataBlob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "headline-styles.css";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
};

export const exportToHTML = (config: HeadlineConfig): void => {
    const css = generateCSS(config);
    const html = generateHTML(config);
    const fullHTML = `
        <!DOCTYPE html>
        <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Headline Widget</title>
                <style>
                    ${css}
                </style>
            </head>

            <body>
                ${html}
            </body>
        </html>
    `;

    const dataBlob = new Blob([fullHTML], { type: "text/html" });
    const url = URL.createObjectURL(dataBlob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "headline.html";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
};

export const copyToClipboard = async (text: string): Promise<boolean> => {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (error: any) {
        console.error("Failed to copy text to clipboard:", error);
        return false;
    }
};
