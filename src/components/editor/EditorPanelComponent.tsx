import { useAppStore, useCanUndo, useCanRedo } from "@/stores/appStore";
import { TypographyEditorComponent } from "./TypographyEditorComponent";
import { TextColorEditorComponent } from "./TextColorEditorComponent";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Undo,
    Redo,
    RotateCcw,
    Monitor,
    Tablet,
    Smartphone,
    Type,
    Palette,
    Zap,
    Download,
    FileType,
} from "lucide-react";
import { TextEditorComponent } from "@/components/editor/TextEditorComponent";
import { ExportPanelComponent } from "@/components/editor/ExportPanelComponent";
import { EffectsEditorComponent } from "@/components/editor/AnimationEditorComponent";
import { SectionComponent } from "@/components/editor/SectionComponent";
import { WordStylingComponent } from "@/components/editor/WordStylingComponent";
import { PreviewMode } from "@/utils/enums";
import { useEffect } from "react";
import type { FC } from "react";
import type { EditorPanelComponentProps } from "@/types/component-props-interfaces";

export const EditorPanelComponent: FC<EditorPanelComponentProps> = ({
    selectedWordIndex,
    tempWordStyles,
    onWordStyleUpdate,
    onWordSelect,
    onClearAllWordStyles,
}) => {
    const {
        config,
        previewMode,
        updateText,
        updateConfig,
        undo,
        redo,
        resetConfig,
        setPreviewMode,
    } = useAppStore();

    const canUndo = useCanUndo();
    const canRedo = useCanRedo();

    // Auto-switch preview mode based on screen size
    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;

            // If current mode is not available on current screen size, switch to appropriate mode
            if (width < 640) {
                // Mobile - only mobile mode available

                if (previewMode !== PreviewMode.MOBILE) {
                    setPreviewMode(PreviewMode.MOBILE);
                }
            } else if (width < 1024) {
                // Tablet - tablet and mobile available, but not desktop

                if (previewMode === PreviewMode.DESKTOP) {
                    setPreviewMode(PreviewMode.TABLET);
                }
            } else {
                // Desktop - all modes available, no auto-switching
            }
        };

        // Check on mount and add debouncing
        let timeoutId: NodeJS.Timeout;
        const debouncedResize = () => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(handleResize, 100);
        };

        // Initial check
        handleResize();

        // Add resize listener with debouncing
        window.addEventListener("resize", debouncedResize);

        // Cleanup
        return () => {
            clearTimeout(timeoutId);
            window.removeEventListener("resize", debouncedResize);
        };
    }, [previewMode, setPreviewMode]);

    // Responsive preview mode buttons based on screen size
    const getAvailablePreviewModes = () => {
        const allModes = [
            {
                mode: PreviewMode.DESKTOP,
                icon: Monitor,
                label: "Desktop",
                minWidth: "lg",
            },
            {
                mode: PreviewMode.TABLET,
                icon: Tablet,
                label: "Tablet",
                minWidth: "md",
            },
            {
                mode: PreviewMode.MOBILE,
                icon: Smartphone,
                label: "Mobile",
                minWidth: "sm",
            },
        ];

        return allModes;
    };

    const previewModeButtons = getAvailablePreviewModes();

    return (
        <div className="rounded-lg lg:p-4 space-y-4 lg:max-h-screen lg:overflow-y-auto">
            {/* Header with Controls */}
            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-gray-900">
                        Headline Editor
                    </h2>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={undo}
                            disabled={!canUndo}
                        >
                            <Undo className="size-3" />
                            <span className="hidden md:block">Undo</span>
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={redo}
                            disabled={!canRedo}
                        >
                            <Redo className="size-3" />
                            <span className="hidden md:block">Redo</span>
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={resetConfig}
                        >
                            <RotateCcw className="size-3" />
                            <span className="hidden md:block">Reset</span>
                        </Button>
                    </div>
                </div>

                {/* Text Input */}
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                        Headline Text
                    </label>
                    <Input
                        value={config.text}
                        onChange={(e: any) => updateText(e.target.value)}
                        placeholder="Your Awesome Headline"
                        className="text-base"
                    />
                </div>
            </div>

            {/* Preview Mode Section */}
            <SectionComponent title="Preview Mode" icon={Monitor}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {/* Mobile: Show only Mobile mode */}
                    <button
                        onClick={() => setPreviewMode(PreviewMode.MOBILE)}
                        className={`
                            sm:hidden flex flex-col items-center justify-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:shadow-sm
                            ${
                                previewMode === PreviewMode.MOBILE
                                    ? "bg-gray-900 text-white border-gray-900"
                                    : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                            }
                        `}
                    >
                        <Smartphone size={18} />
                        <span className="text-xs font-medium">Mobile</span>
                    </button>

                    {/* Tablet: Show Tablet and Mobile modes */}
                    <button
                        onClick={() => setPreviewMode(PreviewMode.TABLET)}
                        className={`
                            hidden sm:flex lg:hidden flex-col items-center justify-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:shadow-sm
                            ${
                                previewMode === PreviewMode.TABLET
                                    ? "bg-gray-900 text-white border-gray-900"
                                    : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                            }
                        `}
                    >
                        <Tablet size={18} />
                        <span className="text-xs font-medium">Tablet</span>
                    </button>
                    <button
                        onClick={() => setPreviewMode(PreviewMode.MOBILE)}
                        className={`
                            hidden sm:flex lg:hidden flex-col items-center justify-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:shadow-sm
                            ${
                                previewMode === PreviewMode.MOBILE
                                    ? "bg-gray-900 text-white border-gray-900"
                                    : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                            }
                        `}
                    >
                        <Smartphone size={18} />
                        <span className="text-xs font-medium">Mobile</span>
                    </button>

                    {/* Desktop: Show all modes */}
                    {previewModeButtons.map(({ mode, icon: Icon, label }) => (
                        <button
                            key={mode}
                            onClick={() => setPreviewMode(mode)}
                            className={`
                                hidden lg:flex flex-col items-center justify-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:shadow-sm
                                ${
                                    previewMode === mode
                                        ? "bg-gray-900 text-white border-gray-900"
                                        : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                                }
                            `}
                        >
                            <Icon size={18} />
                            <span className="text-xs font-medium">{label}</span>
                        </button>
                    ))}
                </div>
            </SectionComponent>

            {/* Typography Section */}
            <SectionComponent title="Typography" icon={Type}>
                <TypographyEditorComponent
                    config={config}
                    onUpdate={(updates) => updateConfig(updates)}
                />
                <div className="mt-4 pt-4 border-t border-gray-100">
                    <TextEditorComponent />
                </div>
            </SectionComponent>

            {/* Colors Section */}
            <SectionComponent title="Colors & Style" icon={Palette}>
                <TextColorEditorComponent config={config} />
            </SectionComponent>

            {/* Word Styling Section */}
            <SectionComponent title="Word Styling" icon={FileType}>
                <WordStylingComponent
                    selectedWordIndex={selectedWordIndex || null}
                    onStyleUpdate={onWordStyleUpdate || (() => {})}
                    currentStyle={
                        selectedWordIndex !== null &&
                        selectedWordIndex !== undefined &&
                        tempWordStyles
                            ? tempWordStyles[selectedWordIndex] || {}
                            : {}
                    }
                    text={config.text}
                    onWordSelect={onWordSelect || (() => {})}
                    onClearAllWordStyles={onClearAllWordStyles || (() => {})}
                />
            </SectionComponent>

            {/* Animation Section */}
            <SectionComponent title="Animations" icon={Zap}>
                <EffectsEditorComponent config={config} />
            </SectionComponent>

            {/* Export Section */}
            <SectionComponent
                title="Export"
                icon={Download}
                defaultExpanded={false}
            >
                <ExportPanelComponent config={config} />
            </SectionComponent>
        </div>
    );
};
