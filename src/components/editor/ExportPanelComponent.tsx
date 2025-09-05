import { useState, type FC } from "react";
import { Button } from "@/components/ui/button";
import { Download, Copy, Check } from "lucide-react";
import type { ExportPanelComponentProps } from "@/types/component-props-interfaces";

export const ExportPanelComponent: FC<ExportPanelComponentProps> = ({
    config,
}) => {
    // No store dependencies needed for this component
    const [copiedType, setCopiedType] = useState<string | null>(null);

    const generateCSS = () => {
        const gradientStyle = config.gradient.enabled
            ? `background: linear-gradient(${
                  config.gradient.direction
              }, ${config.gradient.colors.join(", ")});`
            : `color: ${config.color};`;

        return `.headline {
            font-size: ${config.fontSize}px;
            font-family: "${config.fontFamily}", sans-serif;
            font-weight: ${config.fontWeight};
            text-align: ${config.textAlign};
            letter-spacing: ${config.letterSpacing}px;
            line-height: ${config.lineHeight};
            text-transform: ${config.caseTransform};
            ${gradientStyle}
            ${
                config.gradient.enabled
                    ? "-webkit-background-clip: text;\n    -webkit-text-fill-color: transparent;\n    background-clip: text;"
                    : ""
            }
            ${
                config.textShadow.enabled
                    ? `text-shadow: ${config.textShadow.offsetX}px ${config.textShadow.offsetY}px ${config.textShadow.blur}px ${config.textShadow.color};`
                    : ""
            }
        }`;
    };

    const generateHTML = () => {
        return `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Headline Widget</title>
            <style>
                ${generateCSS()}
            </style>
        </head>
        <body>
            <h1 class="headline">${config.text}</h1>
        </body>
        </html>`;
    };

    const generateCleanConfig = () => {
        // Create a clean config without animations and word styling for export
        const cleanConfig = {
            text: config.text,
            fontSize: config.fontSize,
            fontFamily: config.fontFamily,
            fontWeight: config.fontWeight,
            textAlign: config.textAlign,
            letterSpacing: config.letterSpacing,
            lineHeight: config.lineHeight,
            caseTransform: config.caseTransform,
            color: config.color,
            gradient: config.gradient,
            textShadow: config.textShadow,
            // Exclude animations and word styling from exports
        };
        return cleanConfig;
    };

    const generateJSON = () => {
        return JSON.stringify(generateCleanConfig(), null, 2);
    };

    const downloadFile = (content: string, filename: string, type: string) => {
        const blob = new Blob([content], { type });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const copyToClipboard = async (content: string, type: string) => {
        try {
            await navigator.clipboard.writeText(content);
            setCopiedType(type);
            setTimeout(() => setCopiedType(null), 2000);
        } catch (err) {
            console.error("Failed to copy to clipboard:", err);
        }
    };

    const exportOptions = [
        {
            type: "json",
            label: "JSON Config",
            content: generateJSON(),
            filename: "headline-config.json",
            mimeType: "application/json",
        },
        {
            type: "css",
            label: "CSS Styles",
            content: generateCSS(),
            filename: "headline-styles.css",
            mimeType: "text/css",
        },
        {
            type: "html",
            label: "HTML Page",
            content: generateHTML(),
            filename: "headline.html",
            mimeType: "text/html",
        },
    ];

    return (
        <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Export</h3>
            <div className="space-y-3">
                {exportOptions.map(
                    ({ type, label, content, filename, mimeType }) => (
                        <div
                            key={type}
                            className="p-3 rounded-lg border border-gray-200 bg-gray-50"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-gray-900">
                                    {label}
                                </span>
                            </div>
                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() =>
                                        downloadFile(
                                            content,
                                            filename,
                                            mimeType
                                        )
                                    }
                                    className="flex-1"
                                >
                                    <Download className="size-3 mr-1" />
                                    Download
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() =>
                                        copyToClipboard(content, type)
                                    }
                                    className="flex-1"
                                >
                                    {copiedType === type ? (
                                        <Check className="size-3 mr-1" />
                                    ) : (
                                        <Copy className="size-3 mr-1" />
                                    )}
                                    {copiedType === type ? "Copied!" : "Copy"}
                                </Button>
                            </div>
                        </div>
                    )
                )}
            </div>
        </div>
    );
};
