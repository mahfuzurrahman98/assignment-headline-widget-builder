import { useState, useEffect, type FC, type ChangeEvent } from "react";
import { Input } from "@/components/ui/input";
import type { ColorPickerProps } from "@/types/component-props-interfaces";

export const ColorPicker: FC<ColorPickerProps> = ({
    color,
    onChange,
    label,
    className = "",
    disabled = false,
}) => {
    const [textValue, setTextValue] = useState(color.toUpperCase());

    // Update text value when color prop changes
    useEffect(() => {
        setTextValue(color.toUpperCase());
    }, [color]);

    const handleTextChange = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.toUpperCase();
        setTextValue(value);

        // Validate and update parent immediately for complete hex values
        if (/^#[0-9A-F]{6}$/.test(value)) {
            onChange(value);
        }
        // Also allow 3-character hex codes (e.g., #FFF -> #FFFFFF)
        else if (/^#[0-9A-F]{3}$/.test(value)) {
            const expandedHex = `#${value[1]}${value[1]}${value[2]}${value[2]}${value[3]}${value[3]}`;
            onChange(expandedHex);
        }
    };

    const handleTextBlur = () => {
        // Reset to current valid color if invalid
        if (!/^#[0-9A-F]{6}$/.test(textValue)) {
            setTextValue(color.toUpperCase());
        } else if (textValue !== color.toUpperCase()) {
            // If text is valid but different from current color, update the color
            onChange(textValue);
        }
    };

    const handleColorChange = (e: ChangeEvent<HTMLInputElement>) => {
        const newColor = e.target.value.toUpperCase();
        setTextValue(newColor);
        onChange(newColor);
    };

    return (
        <div className={`space-y-2 ${className}`}>
            {label && (
                <label className="block text-sm font-medium text-gray-700">
                    {label}
                </label>
            )}
            <div className="flex items-center gap-2">
                <input
                    type="color"
                    value={color}
                    onChange={handleColorChange}
                    disabled={disabled}
                    className={`
                        w-12 h-10 rounded cursor-pointer border-0 bg-transparent
                        disabled:opacity-50 disabled:cursor-not-allowed
                    `}
                    aria-label={label || `Select color (current: ${color})`}
                />
                <div className="flex-1">
                    <Input
                        type="text"
                        value={textValue}
                        onChange={handleTextChange}
                        onBlur={handleTextBlur}
                        disabled={disabled}
                        className="font-mono text-sm"
                        placeholder="#000000"
                        maxLength={7}
                    />
                </div>
            </div>
        </div>
    );
};
