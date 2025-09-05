import { Plus, X } from "lucide-react";
import { ColorPicker } from "@/components/ui/custom/ColorPicker";
import { useAppStore } from "@/stores/appStore";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { directionButtons } from "@/lib/data/gradient-directions";
import { ColorMode, GradientDirection } from "@/utils/enums";
import type { FC } from "react";
import type { TextColorEditorComponentProps } from "@/types/component-props-interfaces";
import type { BackgroundOptions, HeadlineConfig, TextShadow } from "@/types";

export const TextColorEditorComponent: FC<TextColorEditorComponentProps> = ({
    config,
}) => {
    const { updateConfig, addRecentColor } = useAppStore();

    const handleTextShadowToggle = (enabled: boolean) => {
        updateConfig(
            {
                textShadow: { ...config.textShadow, enabled },
            },
            enabled ? "Enable text shadow" : "Disable text shadow"
        );
    };

    const handleTextShadowChange = (updates: Partial<TextShadow>) => {
        updateConfig(
            {
                textShadow: { ...config.textShadow, ...updates },
            },
            "Update text shadow"
        );
    };

    const handleBackgroundToggle = (enabled: boolean) => {
        updateConfig(
            {
                backgroundOptions: { ...config.backgroundOptions, enabled },
            },
            enabled ? "Enable background" : "Disable background"
        );
    };

    const handleBackgroundChange = (updates: Partial<BackgroundOptions>) => {
        updateConfig(
            {
                backgroundOptions: { ...config.backgroundOptions, ...updates },
            },
            "Update background"
        );
    };

    const handleColorModeChange = (colorMode: ColorMode) => {
        updateConfig({ colorMode }, `Switch to ${colorMode} color mode`);
    };

    const handleSolidColorChange = (color: string) => {
        updateConfig({ color }, "Change text color");
        addRecentColor(color);
    };

    const handleGradientDirectionChange = (direction: GradientDirection) => {
        updateConfig(
            {
                gradient: { ...config.gradient, direction },
            },
            `Change gradient direction to ${direction}`
        );
    };

    const handleGradientColorChange = (index: number, color: string) => {
        const newColors = [...config.gradient.colors];
        newColors[index] = color;

        const updates: Partial<HeadlineConfig> = {
            gradient: {
                ...config.gradient,
                colors: newColors,
                startColor: newColors[0],
                endColor: newColors[newColors.length - 1],
            },
        };

        updateConfig(updates, "Change gradient color");
        addRecentColor(color);
    };

    const addGradientColor = () => {
        if (config.gradient.colors.length < 10) {
            const newColors = [...config.gradient.colors, "#8b5cf6"];
            updateConfig(
                {
                    gradient: {
                        ...config.gradient,
                        colors: newColors,
                        endColor: newColors[newColors.length - 1],
                    },
                },
                "Add gradient color"
            );
        }
    };

    const removeGradientColor = (index: number) => {
        if (config.gradient.colors.length > 2) {
            const newColors = config.gradient.colors.filter(
                (_, i) => i !== index
            );
            updateConfig(
                {
                    gradient: {
                        ...config.gradient,
                        colors: newColors,
                        startColor: newColors[0],
                        endColor: newColors[newColors.length - 1],
                    },
                },
                "Remove gradient color"
            );
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-sm font-semibold text-gray-800 mb-3">
                    Text Color
                </h3>

                <div className="space-y-4">
                    {/* Color Mode Selection */}
                    <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">
                            Color Type
                        </Label>
                        <div className="grid grid-cols-2 gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                    handleColorModeChange(ColorMode.SOLID)
                                }
                                className={`w-full transition-all duration-200 ${
                                    config.colorMode === ColorMode.SOLID
                                        ? "border-2 border-black bg-gray-50"
                                        : "border border-gray-300 hover:border-gray-400"
                                }`}
                            >
                                Solid
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                    handleColorModeChange(ColorMode.GRADIENT)
                                }
                                className={`w-full transition-all duration-200 ${
                                    config.colorMode === ColorMode.GRADIENT
                                        ? "border-2 border-black bg-gray-50"
                                        : "border border-gray-300 hover:border-gray-400"
                                }`}
                            >
                                Gradient
                            </Button>
                        </div>
                    </div>

                    {/* Solid Color Controls */}
                    {config.colorMode === ColorMode.SOLID && (
                        <div className="space-y-2">
                            <Label className="text-sm font-medium text-gray-700">
                                Text Color
                            </Label>
                            <ColorPicker
                                color={config.color}
                                onChange={handleSolidColorChange}
                            />
                        </div>
                    )}

                    {/* Gradient Controls */}
                    {config.colorMode === ColorMode.GRADIENT && (
                        <div className="space-y-4">
                            {/* Direction */}
                            <div className="space-y-2">
                                <Label className="text-sm font-medium text-gray-700">
                                    Direction
                                </Label>
                                <div className="grid grid-cols-2 gap-2">
                                    {directionButtons.map(
                                        ({ direction, icon: Icon, label }) => (
                                            <Button
                                                key={direction}
                                                variant={
                                                    config.gradient
                                                        .direction === direction
                                                        ? "default"
                                                        : "outline"
                                                }
                                                size="sm"
                                                onClick={() =>
                                                    handleGradientDirectionChange(
                                                        direction
                                                    )
                                                }
                                                className="flex items-center justify-center gap-2"
                                            >
                                                <Icon className="size-4" />
                                                <span className="text-xs font-medium">
                                                    {label}
                                                </span>
                                            </Button>
                                        )
                                    )}
                                </div>
                            </div>

                            {/* Gradient Colors */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <Label className="text-sm font-medium text-gray-700">
                                        Colors ({config.gradient.colors.length})
                                    </Label>
                                    {config.gradient.colors.length < 10 && (
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={addGradientColor}
                                            className=""
                                        >
                                            <Plus className="size-3" />
                                        </Button>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    {config.gradient.colors.map(
                                        (color, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center gap-2"
                                            >
                                                <div className="flex-1">
                                                    <ColorPicker
                                                        color={color}
                                                        onChange={(newColor) =>
                                                            handleGradientColorChange(
                                                                index,
                                                                newColor
                                                            )
                                                        }
                                                    />
                                                </div>
                                                {config.gradient.colors.length >
                                                    2 && (
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() =>
                                                            removeGradientColor(
                                                                index
                                                            )
                                                        }
                                                        className="h-10 w-10 p-0"
                                                    >
                                                        <X className="size-3" />
                                                    </Button>
                                                )}
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>

                            {/* Gradient Preview */}
                            <div className="space-y-2">
                                <Label className="text-sm font-medium text-gray-700">
                                    Preview
                                </Label>
                                <div
                                    className="w-full h-12 rounded border border-gray-200"
                                    style={{
                                        background: `linear-gradient(to ${
                                            config.gradient.direction ===
                                            GradientDirection.LEFT
                                                ? "left"
                                                : config.gradient.direction ===
                                                  GradientDirection.RIGHT
                                                ? "right"
                                                : config.gradient.direction ===
                                                  GradientDirection.UP
                                                ? "top"
                                                : "bottom"
                                        }, ${config.gradient.colors.join(
                                            ", "
                                        )})`,
                                    }}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Text Shadow */}
            <div>
                <h3 className="text-sm font-semibold text-gray-800 mb-3">
                    Text Shadow
                </h3>
                <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                        <Switch
                            checked={config.textShadow.enabled}
                            onCheckedChange={handleTextShadowToggle}
                        />
                        <label className="text-sm font-medium text-gray-700">
                            Enable Text Shadow
                        </label>
                    </div>

                    {config.textShadow.enabled && (
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="block text-xs font-medium text-gray-600">
                                    Blur: {config.textShadow.blur}px
                                </label>
                                <Slider
                                    value={[config.textShadow.blur]}
                                    onValueChange={(value) =>
                                        handleTextShadowChange({
                                            blur: value[0],
                                        })
                                    }
                                    min={0}
                                    max={20}
                                    step={1}
                                    className="w-full"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="block text-xs font-medium text-gray-600">
                                        Offset X: {config.textShadow.offsetX}px
                                    </label>
                                    <Slider
                                        value={[config.textShadow.offsetX]}
                                        onValueChange={(value) =>
                                            handleTextShadowChange({
                                                offsetX: value[0],
                                            })
                                        }
                                        min={-20}
                                        max={20}
                                        step={1}
                                        className="w-full"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-xs font-medium text-gray-600">
                                        Offset Y: {config.textShadow.offsetY}px
                                    </label>
                                    <Slider
                                        value={[config.textShadow.offsetY]}
                                        onValueChange={(value) =>
                                            handleTextShadowChange({
                                                offsetY: value[0],
                                            })
                                        }
                                        min={-20}
                                        max={20}
                                        step={1}
                                        className="w-full"
                                    />
                                </div>
                            </div>

                            <ColorPicker
                                label="Shadow Color"
                                color={config.textShadow.color}
                                onChange={(color: string) =>
                                    handleTextShadowChange({ color })
                                }
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* Background Options */}
            <div>
                <h3 className="text-sm font-semibold text-gray-800 mb-3">
                    Background
                </h3>
                <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                        <Switch
                            checked={config.backgroundOptions.enabled}
                            onCheckedChange={handleBackgroundToggle}
                        />
                        <label className="text-sm font-medium text-gray-700">
                            Enable Background
                        </label>
                    </div>

                    {config.backgroundOptions.enabled && (
                        <div className="space-y-4">
                            <ColorPicker
                                label="Background Color"
                                color={config.backgroundOptions.color}
                                onChange={(color: string) =>
                                    handleBackgroundChange({ color })
                                }
                            />

                            <div className="space-y-2">
                                <label className="block text-xs font-medium text-gray-600">
                                    Opacity:{" "}
                                    {Math.round(
                                        config.backgroundOptions.opacity * 100
                                    )}
                                    %
                                </label>
                                <Slider
                                    value={[config.backgroundOptions.opacity]}
                                    onValueChange={(value) =>
                                        handleBackgroundChange({
                                            opacity: value[0],
                                        })
                                    }
                                    min={0}
                                    max={1}
                                    step={0.1}
                                    className="w-full"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="block text-xs font-medium text-gray-600">
                                    Padding: {config.backgroundOptions.padding}
                                    px
                                </label>
                                <Slider
                                    value={[config.backgroundOptions.padding]}
                                    onValueChange={(value) =>
                                        handleBackgroundChange({
                                            padding: value[0],
                                        })
                                    }
                                    min={0}
                                    max={50}
                                    step={1}
                                    className="w-full"
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
