import { ChevronDown, ChevronUp } from "lucide-react";
import { useState, type FC } from "react";
import type { SectionProps } from "@/types/component-props-interfaces";

export const SectionComponent: FC<SectionProps> = ({
    title,
    icon: Icon,
    children,
    defaultExpanded = true,
}) => {
    const [isExpanded, setIsExpanded] = useState(defaultExpanded);

    return (
        <div className="border border-gray-200 rounded-lg bg-white shadow-sm">
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 hover:rounded-lg transition-colors"
            >
                <div className="flex items-center gap-3">
                    <Icon className="size-5 text-gray-600" />
                    <h3 className="text-sm font-semibold text-gray-900">
                        {title}
                    </h3>
                </div>
                {isExpanded ? (
                    <ChevronUp className="size-4 text-gray-500" />
                ) : (
                    <ChevronDown className="size-4 text-gray-500" />
                )}
            </button>
            {isExpanded && (
                <div className="px-4 pb-4 border-t border-gray-100">
                    <div className="pt-4">{children}</div>
                </div>
            )}
        </div>
    );
};
