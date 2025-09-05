import { useState } from "react";
import { useAppStore } from "@/stores/appStore";
import { HeadlinePreviewComponent } from "@/components/preview/HeadlinePreviewComponent";
import { EditorPanelComponent } from "@/components/editor/EditorPanelComponent";

export default function HeadlineWidgetPage() {
    const { config, previewMode } = useAppStore();

    // Shared temporary word styling state
    const [selectedWordIndex, setSelectedWordIndex] = useState<number | null>(
        null
    );
    const [tempWordStyles, setTempWordStyles] = useState<{
        [wordIndex: number]: {
            fontWeight?: number;
            color?: string;
            backgroundColor?: string;
            borderColor?: string;
            borderWidth?: number;
            padding?: number;
        };
    }>({});

    const handleWordStyleUpdate = (wordIndex: number, style: any) => {
        setTempWordStyles((prev) => {
            // If style is empty object, remove the word entirely
            if (Object.keys(style).length === 0) {
                const newStyles = { ...prev };
                delete newStyles[wordIndex];
                return newStyles;
            }
            
            // Handle clearing individual properties (when value is undefined)
            const currentWordStyle = prev[wordIndex] || {};
            const updatedStyle = { ...currentWordStyle } as any;
            
            Object.entries(style).forEach(([key, value]) => {
                if (value === undefined) {
                    delete updatedStyle[key];
                } else {
                    updatedStyle[key] = value;
                }
            });
            
            // If no properties left, remove the word entirely
            if (Object.keys(updatedStyle).length === 0) {
                const newStyles = { ...prev };
                delete newStyles[wordIndex];
                return newStyles;
            }
            
            return {
                ...prev,
                [wordIndex]: updatedStyle,
            };
        });
    };

    const clearAllWordStyles = () => {
        setTempWordStyles({});
        setSelectedWordIndex(null);
    };

    return (
        <div className="min-h-screen lg:h-screen flex flex-col lg:flex-row">
            {/* Mobile: Preview First, Desktop: Editor First */}
            <div className="flex flex-col lg:flex-row w-full h-full">
                {/* Preview Section - Mobile First, Desktop Right */}
                <div className="order-1 lg:order-2 flex-1 flex flex-col lg:h-screen">
                    {/* Header - Mobile and Desktop */}
                    <div className="bg-white border-b border-gray-200 p-4">
                        <div className="text-center">
                            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                                Headline Widget Builder
                            </h1>
                            <p className="text-sm text-gray-600">
                                Create beautiful, customizable headlines with
                                real-time preview
                            </p>
                        </div>
                    </div>

                    {/* Preview Content */}
                    <div className="p-4 lg:p-8 lg:flex-1 lg:overflow-y-auto">
                        <HeadlinePreviewComponent
                            config={config}
                            previewMode={previewMode}
                            selectedWordIndex={selectedWordIndex}
                            tempWordStyles={tempWordStyles}
                            onWordSelect={setSelectedWordIndex}
                        />
                    </div>
                </div>

                {/* Editor Panel - Mobile Second, Desktop Left */}
                <div className="order-2 lg:order-1 w-full lg:w-80 xl:w-120 bg-white lg:border-r border-gray-200 flex flex-col lg:h-screen">
                    {/* Editor Content */}
                    <div className="p-4 lg:p-0 lg:flex-1 lg:overflow-y-auto">
                        <EditorPanelComponent
                            selectedWordIndex={selectedWordIndex}
                            tempWordStyles={tempWordStyles}
                            onWordStyleUpdate={handleWordStyleUpdate}
                            onWordSelect={setSelectedWordIndex}
                            onClearAllWordStyles={clearAllWordStyles}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
