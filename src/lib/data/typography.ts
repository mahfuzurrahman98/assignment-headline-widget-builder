import { CaseTransform, TextAlign } from "@/utils/enums";
import { AlignCenter, AlignJustify, AlignLeft, AlignRight } from "lucide-react";

export const FONT_FAMILIES = [
    "Roboto",
    "Open Sans",
    "Noto Sans JP",
    "Montserrat",
    "Lato",
    "Poppins",
    "Oswald",
    "Inter",
    "Raleway",
    "Ubuntu",
    "Kanit",
];

export const FONT_WEIGHTS = [
    { value: 100, label: "Thin - 100" },
    { value: 200, label: "Extralight - 200" },
    { value: 300, label: "Light - 300" },
    { value: 400, label: "Regular - 400" },
    { value: 500, label: "Medium - 500" },
    { value: 600, label: "Semibold - 600" },
    { value: 700, label: "Bold - 700" },
    { value: 800, label: "Extrabold - 800" },
    { value: 900, label: "Black - 900" },
];

export const alignmentButtons = [
    { align: TextAlign.LEFT, icon: AlignLeft, label: "Left" },
    { align: TextAlign.CENTER, icon: AlignCenter, label: "Center" },
    { align: TextAlign.RIGHT, icon: AlignRight, label: "Right" },
    { align: TextAlign.JUSTIFY, icon: AlignJustify, label: "Justify" },
];

export const caseTransformButtons = [
    { case: CaseTransform.NONE, label: "Normal" },
    { case: CaseTransform.UPPERCASE, label: "UPPER" },
    { case: CaseTransform.LOWERCASE, label: "lower" },
    { case: CaseTransform.CAPITALIZE, label: "Title" },
    { case: CaseTransform.SENTENCE, label: "Sentence" },
];
