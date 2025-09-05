# Headline Widget Builder

A modern, customizable headline widget built with React + TypeScript + Tailwind CSS. This assignment project showcases advanced typography controls, gradient systems, animations, and export functionality for creating beautiful, embeddable headlines.

## 🚀 Live Demo

**[View Live Demo →](https://widget-builder.mahfuzur.dev/)**

## 📋 Project Overview

This project was built as a demo for a widget development company, demonstrating the ability to create modern, customizable UI components. The Headline Widget allows users to create, customize, and export beautiful headlines with real-time preview and professional-grade controls.

## ✨ Core Features Implemented

### 🎯 **Required Features (All Implemented)**

#### 1. **Editable Headline Text**

-   ✅ Real-time text input with live preview
-   ✅ Character limit indicator
-   ✅ Placeholder text: "Your Awesome Headline"
-   ✅ Instant preview updates

#### 2. **Typography Controls**

-   ✅ **Font Size:** Slider control (12px - 96px range)
-   ✅ **Font Family:** Dropdown with web-safe fonts
    -   Inter, Roboto, Poppins, Montserrat, Playfair Display, Open Sans, Lato, Source Sans Pro
-   ✅ **Font Weight:** Complete range
    -   300 (Light), 400 (Regular), 500 (Medium), 600 (Semi-bold), 700 (Bold), 800 (Extra-bold)

#### 3. **Advanced Color System**

-   ✅ **Color Mode Toggle:** Solid color or Gradient
-   ✅ **Solid Color:** Single color picker with hex input
-   ✅ **Gradient Mode:**
    -   ✅ **Direction Controls:** 4 buttons (→, ←, ↓, ↑)
    -   ✅ **Multiple Colors:** 2-10 color stops with add/remove functionality
    -   ✅ **Color Pickers:** Native HTML color inputs with hex text inputs
-   ✅ **Real-time Preview:** All changes visible immediately

## 🎨 Extra Features Added (Nice-to-Have)

### **1. Word/Segment Styling** ⭐

-   ✅ **Individual Word Selection:** Click any word to style it independently
-   ✅ **Word-Level Typography:** Font weight control per word
-   ✅ **Highlight Colors:** 6 preset highlight colors + custom color picker
-   ✅ **Background Blocks:** Custom background colors with borders
-   ✅ **Border Controls:** Color, width (0-6px), and padding (0-8px)
-   ✅ **Toggle System:** Enable/disable word styling with automatic cleanup

### **2. Modern Effects & Animations** ⭐

-   ✅ **Text Shadow:** Blur amount, X/Y offset, shadow color controls
-   ✅ **GSAP Animations:**
    -   Entrance animations (fade-in, slide-in, scale-in)
    -   Per-letter animations with staggered reveals
    -   Hover effects with smooth easing
    -   Text change animations with smooth transitions
-   ✅ **Interactive Hover Effects:** Color changes and subtle scaling
-   ✅ **Professional Animation Controls:** Duration and delay sliders

### **3. Export Functionality** ⭐

-   ✅ **JSON Export:** Complete configuration download
-   ✅ **CSS Export:** Clean, production-ready CSS classes
-   ✅ **HTML Export:** Complete HTML page with embedded styles
-   ✅ **Copy to Clipboard:** One-click copying for all formats
-   ✅ **Clean Exports:** Excludes animations and word styling (no external dependencies)

### **4. Creative Typography Additions** ⭐

-   ✅ **Text Alignment:** Left, Center, Right, Justify controls
-   ✅ **Case Transform:** UPPERCASE, lowercase, Capitalize Each Word, Sentence case
-   ✅ **Letter Spacing:** Slider control with real-time preview (-2px to 10px)
-   ✅ **Line Height:** Control for multi-line headlines (0.8 to 2.0)

### **5. Advanced UX Features** ⭐

-   ✅ **Responsive Preview:** Mobile, Tablet, Desktop preview modes
-   ✅ **Undo/Redo System:** Full history management with Zustand
-   ✅ **Color Palette Manager:** Recent colors and custom palettes
-   ✅ **Persistent State:** LocalStorage integration
-   ✅ **Mobile-First Design:** Optimized for all screen sizes

## 🛠️ Tech Stack

### **Core Technologies**

-   **React 19** - Latest React with modern hooks
-   **TypeScript** - Full type safety and IntelliSense
-   **Vite** - Lightning-fast build tool and dev server
-   **Tailwind CSS** - Utility-first CSS framework

### **UI & Components**

-   **shadcn/ui** - Modern, accessible component library providing clean, customizable components out of the box
    -   Pre-built Input, Button, Slider, Select, Switch components with consistent styling
    -   Built on Radix UI primitives for accessibility and keyboard navigation
    -   Tailwind CSS integration with customizable design tokens
    -   Copy-paste component system - no package dependencies, full control over code
-   **Lucide React** - Beautiful, consistent icons
-   **Native HTML Color Inputs** - Simplified color picker implementation

### **State & Animation**

-   **Zustand** - Lightweight state management with persistence
-   **GSAP** - Professional-grade animations and transitions
-   **React Hooks** - Modern React patterns and lifecycle management

### **Development & Build**

-   **ESLint** - Code linting and quality enforcement
-   **PostCSS** - CSS processing and optimization
-   **Path Aliases** - Clean import paths with `@/` prefix

## 🏗️ Project Structure

```
headline-widget/
├── src/
│   ├── components/
│   │   ├── editor/                     # Editor panel components
│   │   │   ├── EditorPanelComponent.tsx
│   │   │   ├── TypographyEditorComponent.tsx
│   │   │   ├── TextColorEditorComponent.tsx
│   │   │   ├── WordStylingComponent.tsx
│   │   │   ├── AnimationEditorComponent.tsx
│   │   │   ├── ExportPanelComponent.tsx
│   │   │   ├── TextEditorComponent.tsx
│   │   │   └── SectionComponent.tsx
│   │   ├── preview/                    # Preview components
│   │   │   └── HeadlinePreviewComponent.tsx
│   │   └── ui/                         # shadcn/ui components
│   │       ├── button.tsx
│   │       ├── input.tsx
│   │       ├── slider.tsx
│   │       ├── switch.tsx
│   │       ├── select.tsx
│   │       └── custom/
│   │           └── ColorPicker.tsx
│   ├── stores/
│   │   └── appStore.ts                 # Zustand state management
│   ├── types/
│   │   ├── component-props-interfaces.ts
│   │   ├── appstore-interfaces.ts
│   │   └── headline-config-interfaces.ts
│   ├── utils/
│   │   └── enums.ts                    # Utility enums
│   ├── lib/
│   │   ├── data/
│   │   │   ├── config.ts               # Default configurations
│   │   │   └── typography.ts           # Font data
│   │   └── utils.ts                    # Utility functions
│   ├── pages/
│   │   └── HeadlineWidgetPage.tsx      # Main page component
│   ├── index.css                       # Global styles + Tailwind
│   ├── App.tsx
│   └── main.tsx
├── public/
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

## 🚀 Getting Started

### Prerequisites

-   Node.js 18+
-   npm or yarn package manager
-   Git

### Installation & Setup

1. **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd headline-widget
    ```

2. **Install dependencies:**

    ```bash
    npm install
    ```

3. **Start development server:**

    ```bash
    npm run dev
    ```

4. **Open in browser:**
   Navigate to `http://localhost:5173`

### Development Commands

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npm run type-check

# Lint code
npm run lint
```

## 🎯 Key Implementation Highlights

### **1. Advanced State Management**

-   Zustand store with history management for undo/redo
-   Persistent state with localStorage integration
-   Clean separation of concerns with typed interfaces

### **2. shadcn/ui Component System**

-   **Clean, Professional UI** - Pre-styled components that look polished out of the box
-   **Accessibility First** - Built on Radix UI primitives with proper ARIA attributes
-   **Customizable** - Full control over styling with Tailwind CSS classes
-   **No Vendor Lock-in** - Copy-paste system means you own the code completely
-   **Consistent Design Language** - All form controls (inputs, selects, sliders) share the same visual style

### **3. Professional Animation System**

-   GSAP integration for smooth, performant animations
-   Per-letter animations with staggered reveals
-   Timeline-based animation control
-   Hover effects with advanced easing

### **4. Clean Export System**

-   Production-ready CSS without external dependencies
-   Proper HTML structure with embedded styles
-   JSON configuration for easy integration
-   Copy-to-clipboard functionality

### **5. Responsive Design**

-   Mobile-first approach with natural scrolling
-   Desktop layout with fixed editor and flexible preview
-   Preview mode switching (Mobile/Tablet/Desktop)
-   Optimized for all screen sizes

### **6. Word-Level Styling Innovation**

-   Click-to-select individual words
-   Independent styling per word
-   Background blocks with border controls
-   Automatic cleanup when disabled

## 📱 Design Philosophy

-   **Clean, Modern Interface:** Inspired by Figma/Canva design patterns
-   **Real-time Preview:** All changes visible immediately
-   **Intuitive Controls:** Grouped related options with clear visual hierarchy
-   **Professional Look:** Black and white theme with subtle shadows
-   **Accessibility:** Proper focus states and keyboard navigation

## 🎨 Extra Features Beyond Requirements

### **Creative Additions Implemented:**

1. **Word/Segment Styling** - Unique feature for individual word customization
2. **Advanced Animation System** - GSAP-powered professional animations
3. **Comprehensive Export System** - Multiple formats with clean, dependency-free output
4. **Responsive Preview Modes** - Real-world device simulation
5. **Undo/Redo History** - Professional-grade state management
6. **Color Palette Manager** - Enhanced color workflow
7. **Typography Enhancement Suite** - Letter spacing, line height, case transforms
8. **Mobile-Optimized UX** - Touch-friendly interface with natural scrolling
