import {
    useEffect,
    useRef,
    useState,
    type CSSProperties,
    type FC,
} from "react";
import { generateTextStyle } from "@/utils/gradientHelpers";
import { gsap } from "gsap";
import { TextPlugin } from "gsap/TextPlugin";
import { Play, Check } from "lucide-react";
import { transformText } from "@/utils/textTransformHelpers";
import { Button } from "@/components/ui/button";
import type { HeadlinePreviewComponentProps } from "@/types/component-props-interfaces";
import type { PreviewMode } from "@/utils/enums";

const containerSizes: Record<PreviewMode, string> = {
    desktop: "w-[1024px]",
    tablet: "w-[768px]",
    mobile: "w-[375px]",
};

export const HeadlinePreviewComponent: FC<HeadlinePreviewComponentProps> = ({
    config,
    previewMode,
    selectedWordIndex: propSelectedWordIndex,
    tempWordStyles: propTempWordStyles,
    onWordSelect,
}) => {
    const headlineRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [previousText, setPreviousText] = useState(config.text);
    const [animationKey, setAnimationKey] = useState(0);
    const [isRerendered, setIsRerendered] = useState(false);

    // Use props if provided, otherwise use local state
    const [localSelectedWordIndex, setLocalSelectedWordIndex] = useState<
        number | null
    >(null);
    const [localTempWordStyles, setLocalTempWordStyles] = useState<{
        [wordIndex: number]: {
            fontWeight?: number;
            color?: string;
            backgroundColor?: string;
            borderColor?: string;
            borderWidth?: number;
            padding?: number;
        };
    }>({});

    const selectedWordIndex = propSelectedWordIndex ?? localSelectedWordIndex;
    const tempWordStyles = propTempWordStyles ?? localTempWordStyles;

    // Reset local state when text changes to avoid stale styling
    useEffect(() => {
        if (config.text !== previousText) {
            setLocalSelectedWordIndex(null);
            setLocalTempWordStyles({});
            setPreviousText(config.text);
        }
    }, [config.text, previousText]);

    gsap.registerPlugin(TextPlugin);

    // Base styles
    const baseStyles: CSSProperties = {
        fontSize: `${config.fontSize}px`,
        fontFamily: config.fontFamily,
        fontWeight: config.fontWeight,
        textAlign: config.textAlign,
        letterSpacing: `${config.letterSpacing}px`,
        lineHeight: config.lineHeight,
        cursor: "default",
        userSelect: "none",
        transition: "all 0.3s ease",
        outline: "none",
        textTransform:
            config.caseTransform === "sentence"
                ? "capitalize"
                : config.caseTransform === "none"
                ? "none"
                : config.caseTransform,
    };

    // Apply text shadow
    if (config.textShadow.enabled) {
        baseStyles.textShadow = `${config.textShadow.offsetX}px ${config.textShadow.offsetY}px ${config.textShadow.blur}px ${config.textShadow.color}`;
    }

    // Apply background options
    if (config.backgroundOptions.enabled) {
        baseStyles.backgroundColor = config.backgroundOptions.color;
        baseStyles.opacity = config.backgroundOptions.opacity;
        baseStyles.padding = `${config.backgroundOptions.padding}px`;
        baseStyles.borderRadius = "8px";
        baseStyles.display = "block";
        baseStyles.width = "100%";
    }

    // Apply color styles (after background to avoid conflicts)
    if (config.colorMode === "gradient") {
        Object.assign(baseStyles, generateTextStyle(config.gradient));
    } else {
        baseStyles.color = config.color;
    }

    const finalStyles = baseStyles;

    // GSAP Entrance Animation
    useEffect(() => {
        if (
            !headlineRef.current ||
            !config.animations?.enabled ||
            !config.animations?.entrance?.enabled
        )
            return;

        const { entrance } = config.animations;

        gsap.killTweensOf(headlineRef.current);

        switch (entrance.type) {
            case "fade-in":
                // Pure opacity fade - simple and elegant
                gsap.fromTo(
                    headlineRef.current,
                    { opacity: 0 },
                    {
                        opacity: 1,
                        duration: entrance.duration,
                        delay: entrance.delay,
                        ease: "power1.out",
                    }
                );
                break;
            case "flip-in":
                // 3D flip animation - sophisticated entrance
                gsap.fromTo(
                    headlineRef.current,
                    { opacity: 0, rotationY: -90, transformPerspective: 600 },
                    {
                        opacity: 1,
                        rotationY: 0,
                        duration: entrance.duration,
                        delay: entrance.delay,
                        ease: "power2.out",
                    }
                );
                break;
            case "slide-up":
                // Slide from bottom with opacity
                gsap.fromTo(
                    headlineRef.current,
                    { opacity: 0, y: 100 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: entrance.duration,
                        delay: entrance.delay,
                        ease: "power3.out",
                    }
                );
                break;
            case "slide-left":
                // Slide from left with opacity
                gsap.fromTo(
                    headlineRef.current,
                    { opacity: 0, x: -150 },
                    {
                        opacity: 1,
                        x: 0,
                        duration: entrance.duration,
                        delay: entrance.delay,
                        ease: "power3.out",
                    }
                );
                break;
            case "bounce-in":
                // Bouncy scale animation - playful entrance
                gsap.fromTo(
                    headlineRef.current,
                    { opacity: 0, scale: 0.3, y: -50 },
                    {
                        opacity: 1,
                        scale: 1,
                        y: 0,
                        duration: entrance.duration,
                        delay: entrance.delay,
                        ease: "bounce.out",
                    }
                );
                break;
            case "typewriter":
                // Typewriter effect - character by character reveal
                if (headlineRef.current) {
                    const text = transformText(
                        config.text,
                        config.caseTransform
                    );

                    // Set up the typewriter container
                    headlineRef.current.innerHTML = `<span></span><span class="cursor">|</span>`;
                    const textSpan =
                        headlineRef.current.querySelector("span:first-child");
                    const cursor = headlineRef.current.querySelector(".cursor");

                    if (textSpan && cursor) {
                        // Style the cursor
                        gsap.set(cursor, {
                            opacity: 1,
                            fontSize: "1em",
                            fontWeight: "normal",
                            animation: "none",
                        });

                        // Animate cursor blinking
                        gsap.to(cursor, {
                            opacity: 0,
                            duration: 0.5,
                            repeat: -1,
                            yoyo: true,
                            ease: "power2.inOut",
                        });

                        // Typewriter text animation
                        gsap.to(textSpan, {
                            duration: entrance.duration,
                            delay: entrance.delay,
                            text: {
                                value: text,
                                delimiter: "",
                            },
                            ease: "none",
                            onComplete: () => {
                                // Hide cursor after typing is complete
                                gsap.to(cursor, { opacity: 0, duration: 0.3 });
                            },
                        });
                    }
                }
                break;
        }
    }, [
        animationKey,
        config.animations?.entrance?.type,
        config.animations?.entrance?.enabled,
        config.animations?.enabled,
    ]);

    // Real-time character typing animation
    useEffect(() => {
        if (
            previousText !== config.text &&
            config.animations?.enabled &&
            config.animations?.update?.enabled
        ) {
            const newText = transformText(config.text, config.caseTransform);
            const oldText = transformText(previousText, config.caseTransform);

            // Check if text is getting longer (new character added)
            if (
                newText.length > oldText.length &&
                newText.startsWith(oldText)
            ) {
                // Character was added - animate the new character
                animateNewCharacter(newText, oldText.length);
            } else if (
                newText.length < oldText.length &&
                oldText.startsWith(newText)
            ) {
                // Character was deleted - animate deletion
                animateCharacterDeletion();
            } else {
                // Text was changed significantly - update without animation
                updateTextContent(newText);
            }
        } else {
            // Animations disabled - update directly
            const newText = transformText(config.text, config.caseTransform);
            updateTextContent(newText);
        }

        setPreviousText(config.text);
    }, [
        config.text,
        config.animations?.enabled,
        config.animations?.update?.enabled,
    ]);

    // GSAP Hover Effects
    const handleMouseEnter = () => {
        if (
            !headlineRef.current ||
            !config.animations?.enabled ||
            !config.animations?.hover?.enabled
        )
            return;

        const { hover } = config.animations;
        gsap.to(headlineRef.current, {
            scale: hover.scale,
            textShadow: `0px 5px 15px rgba(0,0,0,${hover.shadowIntensity})`,
            duration: hover.duration,
            ease: "power2.out",
        });
    };

    const handleMouseLeave = () => {
        if (
            !headlineRef.current ||
            !config.animations?.enabled ||
            !config.animations?.hover?.enabled
        )
            return;

        const { hover } = config.animations;
        gsap.to(headlineRef.current, {
            scale: 1,
            textShadow: "0px 0px 0px rgba(0,0,0,0)",
            duration: hover.duration,
            ease: "power2.out",
        });
    };

    // Update text content in DOM
    const updateTextContent = (text: string) => {
        if (headlineRef.current) {
            headlineRef.current.innerHTML = text
                .split("")
                .map(
                    (char, index) =>
                        `<span class="char-${index}" style="display: inline-block;">${
                            char === " " ? "&nbsp;" : char
                        }</span>`
                )
                .join("");
        }
    };

    // Animate newly added character with various effects
    const animateNewCharacter = (newText: string, newCharIndex: number) => {
        updateTextContent(newText);

        if (headlineRef.current) {
            const newCharElement = headlineRef.current.querySelector(
                `.char-${newCharIndex}`
            );

            if (newCharElement && config.animations?.update?.type) {
                const animationType = config.animations.update.type;
                const duration = config.animations.update.duration || 0.5;

                switch (animationType) {
                    case "bounce":
                        gsap.fromTo(
                            newCharElement,
                            {
                                scale: 0.3,
                                y: -20,
                                opacity: 0,
                                rotation: -10,
                            },
                            {
                                scale: 1,
                                y: 0,
                                opacity: 1,
                                rotation: 0,
                                duration: duration,
                                ease: "back.out(1.7)",
                                onComplete: () => {
                                    gsap.to(newCharElement, {
                                        scale: 1.1,
                                        duration: 0.1,
                                        ease: "power2.out",
                                        yoyo: true,
                                        repeat: 1,
                                    });
                                },
                            }
                        );
                        break;

                    case "rotate":
                        gsap.fromTo(
                            newCharElement,
                            {
                                rotation: 180,
                                scale: 0.5,
                                opacity: 0,
                            },
                            {
                                rotation: 0,
                                scale: 1,
                                opacity: 1,
                                duration: duration,
                                ease: "back.out(1.2)",
                            }
                        );
                        break;

                    case "pop":
                        gsap.fromTo(
                            newCharElement,
                            {
                                scale: 0,
                                opacity: 0,
                            },
                            {
                                scale: 1,
                                opacity: 1,
                                duration: duration,
                                ease: "back.out(2.5)",
                            }
                        );
                        break;

                    case "elastic":
                        gsap.fromTo(
                            newCharElement,
                            {
                                scaleX: 0.1,
                                scaleY: 1.5,
                                opacity: 0,
                            },
                            {
                                scaleX: 1,
                                scaleY: 1,
                                opacity: 1,
                                duration: duration,
                                ease: "elastic.out(1, 0.5)",
                            }
                        );
                        break;

                    case "typewriter":
                        gsap.fromTo(
                            newCharElement,
                            {
                                opacity: 0,
                                x: -5,
                            },
                            {
                                opacity: 1,
                                x: 0,
                                duration: duration * 0.5,
                                ease: "power1.out",
                            }
                        );
                        // Add blinking cursor effect
                        const cursor = document.createElement("span");
                        cursor.textContent = "|";
                        cursor.style.opacity = "1";
                        cursor.style.marginLeft = "2px";
                        cursor.className = "typing-cursor";
                        newCharElement.parentNode?.appendChild(cursor);

                        gsap.to(cursor, {
                            opacity: 0,
                            duration: 0.5,
                            repeat: 3,
                            yoyo: true,
                            onComplete: () => cursor.remove(),
                        });
                        break;

                    default:
                        // Fallback to bounce
                        gsap.fromTo(
                            newCharElement,
                            { scale: 0.3, opacity: 0 },
                            {
                                scale: 1,
                                opacity: 1,
                                duration: duration,
                                ease: "back.out(1.7)",
                            }
                        );
                }
            }
        }
    };

    // Force rerender entrance animation
    const handleRerender = () => {
        setAnimationKey((prev) => prev + 1);
        setIsRerendered(true);

        // Reset icon back to Play after 2 seconds
        setTimeout(() => {
            setIsRerendered(false);
        }, 2000);
    };

    // Animate character deletion with shake effect
    const animateCharacterDeletion = () => {
        if (headlineRef.current) {
            const chars =
                headlineRef.current.querySelectorAll('[class^="char-"]');
            const lastChar = chars[chars.length - 1];

            if (lastChar) {
                gsap.to(lastChar, {
                    x: -5,
                    opacity: 0.5,
                    duration: 0.1,
                    ease: "power2.out",
                    yoyo: true,
                    repeat: 1,
                    onComplete: () => {
                        const newText = transformText(
                            config.text,
                            config.caseTransform
                        );
                        updateTextContent(newText);
                    },
                });
            } else {
                const newText = transformText(
                    config.text,
                    config.caseTransform
                );
                updateTextContent(newText);
            }
        }
    };

    // Initial text setup
    useEffect(() => {
        const isTypewriterEntrance =
            config.animations?.entrance?.type === "typewriter" &&
            config.animations?.enabled &&
            config.animations?.entrance?.enabled;

        if (!isTypewriterEntrance) {
            const text = transformText(config.text, config.caseTransform);
            updateTextContent(text);
        }
    }, [config.caseTransform]);

    // Handle word click for styling
    const handleWordClick = (wordIndex: number) => {
        if (onWordSelect) {
            onWordSelect(wordIndex === selectedWordIndex ? null : wordIndex);
        }
    };

    // Render text content with temporary word styling
    const renderText = () => {
        if (
            config.animations?.entrance?.type === "typewriter" &&
            config.animations?.enabled &&
            config.animations?.entrance?.enabled
        ) {
            return ""; // Typewriter animation will handle content
        }

        // Check if we have temporary word styles to apply
        const hasWordStyles = tempWordStyles && Object.keys(tempWordStyles).length > 0;
        
        if (!hasWordStyles) {
            // Default: render transformed text as before
            return transformText(config.text, config.caseTransform);
        }

        // Render with temporary word styling
        const words = transformText(config.text, config.caseTransform).split(/(\s+)/);
        let wordIndex = 0;
        
        return words.map((part, index) => {
            // Skip whitespace parts
            if (/^\s+$/.test(part)) {
                return part;
            }
            
            const currentWordIndex = wordIndex++;
            const wordStyle = tempWordStyles[currentWordIndex];
            const isSelected = selectedWordIndex === currentWordIndex;
            
            if (!wordStyle && !isSelected) {
                return part;
            }
            
            // Build combined style for the word
            const combinedStyle: React.CSSProperties = {
                cursor: 'pointer',
                position: 'relative',
                display: 'inline-block',
                transition: 'all 0.2s ease',
                ...wordStyle,
            };
            
            // Add border if specified and greater than 0
            if (wordStyle?.borderWidth && wordStyle?.borderWidth > 0 && wordStyle?.borderColor) {
                combinedStyle.border = `${wordStyle.borderWidth}px solid ${wordStyle.borderColor}`;
            }
            
            // Add padding if specified
            if (wordStyle?.padding) {
                combinedStyle.padding = `${wordStyle.padding}px`;
            }
            
            // Remove selection indicator from preview - it's now in editor only
            
            return (
                <span
                    key={`word-${currentWordIndex}-${index}`}
                    style={combinedStyle}
                    onClick={() => handleWordClick(currentWordIndex)}
                    className="hover:opacity-80"
                >
                    {part}
                </span>
            );
        });
    };

    return (
        <div
            ref={containerRef}
            className={`${containerSizes[previewMode]} mx-auto p-8 bg-white rounded-lg shadow-lg border-2 border-gray-900 min-h-[300px] flex items-center justify-center relative`}
        >
            {/* Play Button */}
            <div className="absolute top-2 right-2 z-10">
                <Button size="sm" onClick={handleRerender}>
                    {isRerendered ? <Check size={16} /> : <Play size={16} />}
                    {isRerendered ? "Rendered" : "Re-render"}
                </Button>
            </div>

            <div
                ref={headlineRef}
                style={finalStyles}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                {renderText()}
            </div>
        </div>
    );
};
