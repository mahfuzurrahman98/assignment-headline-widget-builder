import { useState } from "react";
import * as React from "react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { ColorPicker } from "@/components/ui/custom/ColorPicker";
import { FONT_WEIGHTS } from "@/lib/data/typography";
import { Type } from "lucide-react";

interface WordStylingProps {
    selectedWordIndex: number | null;
    onStyleUpdate: (wordIndex: number, style: any) => void;
    currentStyle?: any;
    text: string;
    onWordSelect: (wordIndex: number | null) => void;
    onClearAllWordStyles?: () => void;
}

export const WordStylingComponent = ({
    selectedWordIndex,
    onStyleUpdate,
    currentStyle = {},
    text,
    onWordSelect,
    onClearAllWordStyles,
}: WordStylingProps) => {
    const [isWordStylingEnabled, setIsWordStylingEnabled] = useState(false);
    const words = text.split(/\s+/).filter((word) => word.length > 0);

    // Highlight color highlightColors
    const highlightColors = [
        { name: "Yellow", color: "#FFEB3B" },
        { name: "Light Green", color: "#C8E6C9" },
        { name: "Light Blue", color: "#BBDEFB" },
        { name: "Light Pink", color: "#F8BBD9" },
        { name: "Light Orange", color: "#FFE0B2" },
        { name: "Light Purple", color: "#E1BEE7" },
    ];

    const handleStyleChange = (property: string, value: any) => {
        if (selectedWordIndex !== null) {
            onStyleUpdate(selectedWordIndex, { [property]: value });
        }
    };

    // Apply default values when word is first selected
    const applyDefaultStyling = () => {
        if (
            selectedWordIndex !== null &&
            !currentStyle.fontWeight &&
            !currentStyle.backgroundColor
        ) {
            onStyleUpdate(selectedWordIndex, {
                fontWeight: 100,
                backgroundColor: "#FFEB3B", // Yellow default
                borderColor: "#000000", // Black default to match color picker
                borderWidth: 2,
                padding: 0,
            });
        }
    };

    // Apply defaults when a word is selected
    React.useEffect(() => {
        if (selectedWordIndex !== null && isWordStylingEnabled) {
            applyDefaultStyling();
        }
    }, [selectedWordIndex, isWordStylingEnabled]);

    // Reset word styling when text changes
    React.useEffect(() => {
        setIsWordStylingEnabled(false);
        if (onWordSelect) {
            onWordSelect(null);
        }
    }, [text]);

    // Clear all word styles when word styling is turned off
    React.useEffect(() => {
        if (!isWordStylingEnabled && onClearAllWordStyles) {
            onClearAllWordStyles();
        }
    }, [isWordStylingEnabled]);

    return (
        <div className="space-y-4">
            {/* Word Styling Toggle */}
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                    <Label className="text-sm font-medium text-gray-700">
                        Word Styling
                    </Label>
                    <p className="text-xs text-gray-500">
                        Enable individual word styling
                    </p>
                </div>
                <Switch
                    checked={isWordStylingEnabled}
                    onCheckedChange={(checked) => {
                        setIsWordStylingEnabled(checked);
                        if (!checked) {
                            onWordSelect(null);
                        }
                    }}
                />
            </div>

            {!isWordStylingEnabled ? (
                <div className="text-center py-8 text-gray-500">
                    <Type size={32} className="mx-auto mb-2 opacity-50" />
                    <p className="text-sm">
                        Enable word styling to get started
                    </p>
                </div>
            ) : (
                <>
                    {/* Word Selection Interface */}
                    <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">
                            Select Word to Style
                        </Label>
                        <div className="p-3 border rounded-lg bg-gray-50">
                            <div className="flex flex-wrap gap-1">
                                {words.map((word, index) => {
                                    // Safety check for empty or invalid words
                                    if (!word || word.trim().length === 0) {
                                        return null;
                                    }

                                    const handleWordClick = () => {
                                        try {
                                            if (
                                                onWordSelect &&
                                                typeof onWordSelect ===
                                                    "function"
                                            ) {
                                                const newSelection =
                                                    index === selectedWordIndex
                                                        ? null
                                                        : index;
                                                onWordSelect(newSelection);
                                            }
                                        } catch (error) {
                                            console.error(
                                                "Error in word selection:",
                                                error
                                            );
                                        }
                                    };

                                    return (
                                        <button
                                            key={`word-${index}`}
                                            onClick={handleWordClick}
                                            type="button"
                                            className={`px-2 py-1 text-sm rounded border transition-colors ${
                                                selectedWordIndex === index
                                                    ? "bg-black text-white border-black"
                                                    : "bg-white text-gray-700 border-gray-300 hover:border-gray-400 hover:bg-gray-50"
                                            }`}
                                        >
                                            {word.trim()}
                                        </button>
                                    );
                                })}
                            </div>
                            {words.length === 0 && (
                                <p className="text-sm text-gray-500 text-center py-2">
                                    Enter some text to see words
                                </p>
                            )}
                        </div>
                    </div>

                    {selectedWordIndex === null ? (
                        <div className="text-center py-8 text-gray-500">
                            <Type
                                size={32}
                                className="mx-auto mb-2 opacity-50"
                            />
                            <p className="text-sm">
                                Select a word above to style it
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {/* Font Weight */}
                            <div className="space-y-2">
                                <Label className="text-sm font-medium text-gray-700">
                                    Font Weight
                                </Label>
                                <Select
                                    value={(
                                        currentStyle.fontWeight || 100
                                    ).toString()}
                                    onValueChange={(value) =>
                                        handleStyleChange(
                                            "fontWeight",
                                            Number(value)
                                        )
                                    }
                                >
                                    <SelectTrigger className="w-full h-9">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {FONT_WEIGHTS.map((weight) => (
                                            <SelectItem
                                                key={weight.value}
                                                value={weight.value.toString()}
                                            >
                                                {weight.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Text Color */}
                            <div className="space-y-3">
                                <ColorPicker
                                    color={currentStyle.color || "#000000"}
                                    onChange={(color) =>
                                        handleStyleChange("color", color)
                                    }
                                    label="Text Color"
                                />
                            </div>

                            {/* Background Block Section */}
                            <div className="space-y-4 p-4 border rounded-lg bg-gray-50">
                                <h3 className="text-sm font-medium text-gray-800">
                                    Background Block
                                </h3>

                                {/* Highlight Color Presets */}
                                <div className="space-y-2">
                                    <Label className="text-sm font-medium text-gray-700">
                                        Highlight Color
                                    </Label>
                                    <div className="flex gap-2 mb-3">
                                        {highlightColors.map(
                                            (highlightColor) => {
                                                const isSelected =
                                                    (currentStyle.backgroundColor ||
                                                        "#FFEB3B") ===
                                                    highlightColor.color;
                                                return (
                                                    <button
                                                        key={
                                                            highlightColor.name
                                                        }
                                                        onClick={() =>
                                                            handleStyleChange(
                                                                "backgroundColor",
                                                                highlightColor.color
                                                            )
                                                        }
                                                        className={`size-8 rounded border-2 transition-all hover:scale-105 ${
                                                            isSelected
                                                                ? "border-gray-800 ring-2 ring-gray-300"
                                                                : "border-gray-300 hover:border-gray-400"
                                                        }`}
                                                        style={{
                                                            backgroundColor:
                                                                highlightColor.color,
                                                        }}
                                                        title={
                                                            highlightColor.name
                                                        }
                                                    />
                                                );
                                            }
                                        )}
                                    </div>
                                    <ColorPicker
                                        color={
                                            currentStyle.backgroundColor ||
                                            "#FFEB3B"
                                        }
                                        onChange={(color) =>
                                            handleStyleChange(
                                                "backgroundColor",
                                                color
                                            )
                                        }
                                        label="Custom Color"
                                    />
                                </div>

                                {/* Border Color */}
                                <div className="space-y-2">
                                    <ColorPicker
                                        color={
                                            currentStyle.borderColor ||
                                            "#000000"
                                        }
                                        onChange={(color) =>
                                            handleStyleChange(
                                                "borderColor",
                                                color
                                            )
                                        }
                                        label="Border Color"
                                    />
                                </div>

                                {/* Border Width and Padding Side by Side */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label className="text-sm font-medium text-gray-700">
                                            Border Width
                                        </Label>
                                        <Select
                                            value={(
                                                currentStyle.borderWidth || 2
                                            ).toString()}
                                            onValueChange={(value) =>
                                                handleStyleChange(
                                                    "borderWidth",
                                                    Number(value)
                                                )
                                            }
                                        >
                                            <SelectTrigger className="w-full h-9">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {[0, 1, 2, 3, 4, 5, 6].map(
                                                    (unit: number) => (
                                                        <SelectItem
                                                            value={unit.toString()}
                                                        >
                                                            {unit}px
                                                        </SelectItem>
                                                    )
                                                )}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-sm font-medium text-gray-700">
                                            Padding
                                        </Label>
                                        <Select
                                            value={(
                                                currentStyle.padding || 0
                                            ).toString()}
                                            onValueChange={(value) =>
                                                handleStyleChange(
                                                    "padding",
                                                    Number(value)
                                                )
                                            }
                                        >
                                            <SelectTrigger className="w-full h-9">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {[
                                                    0, 1, 2, 3, 4, 5, 6, 7, 8,
                                                ].map((unit: number) => (
                                                    <SelectItem
                                                        value={unit.toString()}
                                                    >
                                                        {unit}px
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};
