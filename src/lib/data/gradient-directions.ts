import { GradientDirection } from "@/utils/enums";
import {
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    ChevronUp,
} from "lucide-react";

export const directionButtons = [
    {
        direction: GradientDirection.LEFT,
        icon: ChevronLeft,
        label: "Left",
    },
    {
        direction: GradientDirection.RIGHT,
        icon: ChevronRight,
        label: "Right",
    },
    {
        direction: GradientDirection.UP,
        icon: ChevronUp,
        label: "Up",
    },
    {
        direction: GradientDirection.DOWN,
        icon: ChevronDown,
        label: "Down",
    },
];
