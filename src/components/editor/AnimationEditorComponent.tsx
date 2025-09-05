import { Switch } from "@/components/ui/switch";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useAppStore } from "@/stores/appStore";
import { Slider } from "@/components/ui/slider";
import type { FC } from "react";
import type { EffectsEditorComponentProps } from "@/types/component-props-interfaces";
import { EntranceAnimationType } from "@/utils/enums";

export const EffectsEditorComponent: FC<EffectsEditorComponentProps> = ({
    config,
}) => {
    const { updateConfig } = useAppStore();

    const handleAnimationToggle = (enabled: boolean) => {
        updateConfig(
            {
                animations: { ...config.animations, enabled },
            },
            enabled ? "Enable animations" : "Disable animations"
        );
    };

    const handleEntranceAnimationChange = (
        updates: Partial<typeof config.animations.entrance>
    ) => {
        updateConfig(
            {
                animations: {
                    ...config.animations,
                    entrance: { ...config.animations.entrance, ...updates },
                },
            },
            "Update entrance animation"
        );
    };

    const handleHoverAnimationChange = (
        updates: Partial<typeof config.animations.hover>
    ) => {
        updateConfig(
            {
                animations: {
                    ...config.animations,
                    hover: { ...config.animations.hover, ...updates },
                },
            },
            "Update hover animation"
        );
    };

    const handleUpdateAnimationChange = (
        updates: Partial<typeof config.animations.update>
    ) => {
        updateConfig(
            {
                animations: {
                    ...config.animations,
                    update: { ...config.animations.update, ...updates },
                },
            },
            "Update text change animation"
        );
    };

    return (
        <div className="space-y-6">
            {/* Animations */}
            <h3 className="text-sm font-semibold text-gray-800 mb-3">
                Animations (GSAP)
            </h3>
            <div className="space-y-4">
                <div className="flex items-center space-x-2">
                    <Switch
                        checked={config.animations?.enabled || false}
                        onCheckedChange={handleAnimationToggle}
                    />
                    <label className="text-sm font-medium text-gray-700">
                        Enable Animations
                    </label>
                </div>

                {config.animations?.enabled && (
                    <div className="space-y-6 p-4 border rounded-lg bggray-50">
                        {/* Entrance Animation */}
                        <div className="space-y-3">
                            <div className="flex items-center space-x-2">
                                <Switch
                                    checked={config.animations.entrance.enabled}
                                    onCheckedChange={(enabled) =>
                                        handleEntranceAnimationChange({
                                            enabled,
                                        })
                                    }
                                />
                                <h4 className="text-sm font-medium text-gray-800">
                                    Entrance Animation
                                </h4>
                            </div>

                            {config.animations.entrance.enabled && (
                                <div className="space-y-3 pl-6">
                                    <div className="space-y-2">
                                        <label className="block text-xs font-medium text-gray-600">
                                            Animation Type
                                        </label>
                                        <Select
                                            value={
                                                config.animations.entrance.type
                                            }
                                            onValueChange={(value) =>
                                                handleEntranceAnimationChange({
                                                    type: value as any,
                                                })
                                            }
                                        >
                                            <SelectTrigger className="w-full">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem
                                                    value={
                                                        EntranceAnimationType.FADE_IN
                                                    }
                                                >
                                                    Fade In
                                                </SelectItem>
                                                <SelectItem
                                                    value={
                                                        EntranceAnimationType.FLIP_IN
                                                    }
                                                >
                                                    Flip In
                                                </SelectItem>
                                                <SelectItem
                                                    value={
                                                        EntranceAnimationType.SLIDE_UP
                                                    }
                                                >
                                                    Slide Up
                                                </SelectItem>
                                                <SelectItem
                                                    value={
                                                        EntranceAnimationType.SLIDE_LEFT
                                                    }
                                                >
                                                    Slide Left
                                                </SelectItem>
                                                <SelectItem
                                                    value={
                                                        EntranceAnimationType.BOUNCE_IN
                                                    }
                                                >
                                                    Bounce In
                                                </SelectItem>
                                                <SelectItem
                                                    value={
                                                        EntranceAnimationType.TYPEWRITER
                                                    }
                                                >
                                                    Typewriter
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-xs font-medium text-gray-600">
                                            Duration:{" "}
                                            {
                                                config.animations.entrance
                                                    .duration
                                            }
                                            s
                                        </label>
                                        <Slider
                                            value={[
                                                config.animations.entrance
                                                    .duration,
                                            ]}
                                            onValueChange={(value) =>
                                                handleEntranceAnimationChange({
                                                    duration: value[0],
                                                })
                                            }
                                            min={0.1}
                                            max={3}
                                            step={0.1}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-xs font-medium text-gray-600">
                                            Delay:{" "}
                                            {config.animations.entrance.delay}s
                                        </label>
                                        <Slider
                                            value={[
                                                config.animations.entrance
                                                    .delay,
                                            ]}
                                            onValueChange={(value) =>
                                                handleEntranceAnimationChange({
                                                    delay: value[0],
                                                })
                                            }
                                            min={0}
                                            max={2}
                                            step={0.1}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Hover Animation */}
                        <div className="space-y-3">
                            <div className="flex items-center space-x-2">
                                <Switch
                                    checked={config.animations.hover.enabled}
                                    onCheckedChange={(enabled) =>
                                        handleHoverAnimationChange({
                                            enabled,
                                        })
                                    }
                                />
                                <h4 className="text-sm font-medium text-gray-800">
                                    Hover Animation
                                </h4>
                            </div>

                            {config.animations.hover.enabled && (
                                <div className="space-y-2 pl-6">
                                    <div className="space-y-2">
                                        <label className="block text-xs font-medium text-gray-600">
                                            Scale:{" "}
                                            {config.animations.hover.scale}
                                        </label>
                                        <Slider
                                            value={[
                                                config.animations.hover.scale,
                                            ]}
                                            onValueChange={(value) =>
                                                handleHoverAnimationChange({
                                                    scale: value[0],
                                                })
                                            }
                                            min={1}
                                            max={1.3}
                                            step={0.05}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-xs font-medium text-gray-600">
                                            Shadow Intensity:{" "}
                                            {
                                                config.animations.hover
                                                    .shadowIntensity
                                            }
                                        </label>
                                        <Slider
                                            value={[
                                                config.animations.hover
                                                    .shadowIntensity,
                                            ]}
                                            onValueChange={(value) =>
                                                handleHoverAnimationChange({
                                                    shadowIntensity: value[0],
                                                })
                                            }
                                            min={0}
                                            max={1}
                                            step={0.1}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-xs font-medium text-gray-600">
                                            Duration:{" "}
                                            {config.animations.hover.duration}s
                                        </label>
                                        <Slider
                                            value={[
                                                config.animations.hover
                                                    .duration,
                                            ]}
                                            onValueChange={(value) =>
                                                handleHoverAnimationChange({
                                                    duration: value[0],
                                                })
                                            }
                                            min={0.1}
                                            max={1}
                                            step={0.1}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Update Animation */}
                        <div className="space-y-3">
                            <div className="flex items-center space-x-2">
                                <Switch
                                    checked={config.animations.update.enabled}
                                    onCheckedChange={(enabled) =>
                                        handleUpdateAnimationChange({
                                            enabled,
                                        })
                                    }
                                />
                                <h4 className="text-sm font-medium text-gray-800">
                                    Text Change Animation
                                </h4>
                            </div>

                            {config.animations.update.enabled && (
                                <div className="space-y-3 pl-6">
                                    <div className="space-y-2">
                                        <label className="block text-xs font-medium text-gray-600">
                                            Animation Type
                                        </label>
                                        <Select
                                            value={
                                                config.animations.update.type
                                            }
                                            onValueChange={(value) =>
                                                handleUpdateAnimationChange({
                                                    type: value as any,
                                                })
                                            }
                                        >
                                            <SelectTrigger className="w-full">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="bounce">
                                                    Bounce
                                                </SelectItem>
                                                <SelectItem value="pop">
                                                    Pop
                                                </SelectItem>
                                                <SelectItem value="rotate">
                                                    Rotate
                                                </SelectItem>
                                                <SelectItem value="elastic">
                                                    Elastic
                                                </SelectItem>
                                                <SelectItem value="typewriter">
                                                    Typewriter
                                                </SelectItem>
                                                <SelectItem value="scale">
                                                    Scale
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-xs font-medium text-gray-600">
                                            Duration:{" "}
                                            {config.animations.update.duration}s
                                        </label>
                                        <Slider
                                            value={[
                                                config.animations.update
                                                    .duration,
                                            ]}
                                            onValueChange={(value) =>
                                                handleUpdateAnimationChange({
                                                    duration: value[0],
                                                })
                                            }
                                            min={0.1}
                                            max={2}
                                            step={0.1}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-xs font-medium text-gray-600">
                                            Easing
                                        </label>
                                        <Select
                                            value={
                                                config.animations.update.easing
                                            }
                                            onValueChange={(value) =>
                                                handleUpdateAnimationChange({
                                                    easing: value as any,
                                                })
                                            }
                                        >
                                            <SelectTrigger className="w-full">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="ease">
                                                    Ease
                                                </SelectItem>
                                                <SelectItem value="ease-in">
                                                    Ease In
                                                </SelectItem>
                                                <SelectItem value="ease-out">
                                                    Ease Out
                                                </SelectItem>
                                                <SelectItem value="ease-in-out">
                                                    Ease In Out
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
