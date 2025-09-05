import { useAppStore } from "@/stores/appStore";
import { alignmentButtons, caseTransformButtons } from "@/lib/data/typography";
import type { FC } from "react";
import type { HeadlineConfig } from "@/types";

export const TextEditorComponent: FC = () => {
    const { config, updateConfig } = useAppStore();

    const handleAlignmentChange = (textAlign: HeadlineConfig["textAlign"]) => {
        updateConfig({ textAlign }, `Change text alignment to ${textAlign}`);
    };

    const handleCaseTransformChange = (
        caseTransform: HeadlineConfig["caseTransform"]
    ) => {
        updateConfig(
            { caseTransform },
            `Change case transform to ${caseTransform}`
        );
    };

    return (
        <div className="space-y-4">
            {/* Text Alignment */}
            <div className="space-y-3">
                <h4 className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                    Text Alignment
                </h4>
                <div className="grid grid-cols-4 gap-1">
                    {alignmentButtons.map(({ align, icon: Icon, label }) => (
                        <button
                            key={align}
                            onClick={() => handleAlignmentChange(align)}
                            className={`flex flex-col items-center justify-center gap-1 p-2 rounded-lg border transition-all duration-200 hover:shadow-sm ${
                                config.textAlign === align
                                    ? "bg-gray-900 text-white border-gray-900"
                                    : "bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                            }`}
                            title={label}
                        >
                            <Icon className="size-3" />
                            <span className="text-xs font-medium">{label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Case Transform */}
            <div className="space-y-3">
                <h4 className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                    Text Case
                </h4>
                <div className="grid grid-cols-2 gap-2">
                    {caseTransformButtons.map(({ case: caseValue, label }) => (
                        <button
                            key={caseValue}
                            onClick={() => handleCaseTransformChange(caseValue)}
                            className={`px-3 py-2 text-xs font-medium rounded-lg border transition-all duration-200 hover:shadow-sm ${
                                config.caseTransform === caseValue
                                    ? "bg-gray-900 text-white border-gray-900"
                                    : "bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                            }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
