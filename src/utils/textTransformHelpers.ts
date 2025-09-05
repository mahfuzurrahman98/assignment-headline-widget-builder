export const transformText = (text: string, caseTransform?: string): string => {
    if (!caseTransform || caseTransform === "none") {
        return text;
    }

    switch (caseTransform) {
        case "uppercase":
            return text.toUpperCase();
        case "lowercase":
            return text.toLowerCase();
        case "capitalize":
            return text.replace(/\b\w/g, (char) => char.toUpperCase());
        case "sentence":
            return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
        default:
            return text;
    }
};
