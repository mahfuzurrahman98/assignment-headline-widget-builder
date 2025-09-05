import { FONT_FAMILIES, FONT_WEIGHTS } from "@/lib/data/typography";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import type { FC } from "react";
import type { TypographyEditorComponentProps } from "@/types/component-props-interfaces";

export const TypographyEditorComponent: FC<TypographyEditorComponentProps> = ({
    config,
    onUpdate,
}) => {
    const fontOptions = FONT_FAMILIES.map((font) => ({
        value: font,
        label: font,
    }));
    const weightOptions = FONT_WEIGHTS.map((weight) => ({
        value: weight.value,
        label: weight.label,
    }));

    return (
        <div className="space-y-4">
            {/* Font Controls */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label className="text-xs font-medium text-gray-600">
                        Font Family
                    </Label>
                    <Select
                        value={config.fontFamily}
                        onValueChange={(fontFamily) =>
                            onUpdate({ fontFamily: fontFamily as string })
                        }
                    >
                        <SelectTrigger className="w-full h-9">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {fontOptions.map((option) => (
                                <SelectItem
                                    key={option.value}
                                    value={option.value}
                                >
                                    <span style={{ fontFamily: option.value }}>
                                        {option.label}
                                    </span>
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <Label className="text-xs font-medium text-gray-600">
                        Font Weight
                    </Label>
                    <Select
                        value={config.fontWeight.toString()}
                        onValueChange={(fontWeight) =>
                            onUpdate({ fontWeight: Number(fontWeight) })
                        }
                    >
                        <SelectTrigger className="w-full h-9">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {weightOptions.map((option) => (
                                <SelectItem
                                    key={option.value}
                                    value={option.value.toString()}
                                >
                                    {option.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {/* Size Controls */}
            <div className="space-y-4">
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label className="text-xs font-medium text-gray-600">
                            Font Size
                        </Label>
                        <span className="text-xs font-medium text-gray-900 bg-gray-100 px-2 py-1 rounded">
                            {config.fontSize}px
                        </span>
                    </div>
                    <Slider
                        value={[config.fontSize]}
                        onValueChange={(value) =>
                            onUpdate({ fontSize: value[0] })
                        }
                        min={12}
                        max={96}
                        step={1}
                        className="w-full"
                    />
                </div>

                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label className="text-xs font-medium text-gray-600">
                            Letter Spacing
                        </Label>
                        <span className="text-xs font-medium text-gray-900 bg-gray-100 px-2 py-1 rounded">
                            {config.letterSpacing}px
                        </span>
                    </div>
                    <Slider
                        value={[config.letterSpacing]}
                        onValueChange={(value) =>
                            onUpdate({ letterSpacing: value[0] })
                        }
                        min={-5}
                        max={10}
                        step={0.1}
                        className="w-full"
                    />
                </div>

                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label className="text-xs font-medium text-gray-600">
                            Line Height
                        </Label>
                        <span className="text-xs font-medium text-gray-900 bg-gray-100 px-2 py-1 rounded">
                            {config.lineHeight}
                        </span>
                    </div>
                    <Slider
                        value={[config.lineHeight]}
                        onValueChange={(value) =>
                            onUpdate({ lineHeight: value[0] })
                        }
                        min={0.8}
                        max={2.5}
                        step={0.1}
                        className="w-full"
                    />
                </div>
            </div>
        </div>
    );
};
