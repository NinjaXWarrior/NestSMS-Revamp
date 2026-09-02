# Language Translator Component Structure

This directory contains a well-organized, modular translator implementation with clear separation of concerns.

## Architecture

```
_components/
├── hooks/                          # Custom React hooks
│   ├── useTranslation.ts          # API translation logic
│   ├── useHistory.ts              # Undo/redo functionality
│   └── index.ts                   # Hook exports
├── CorrectionsToggle.tsx          # Toggle for corrections-only mode
├── LanguageSelector.tsx           # Language selection dropdowns with swap
├── TranslatorActionBar.tsx        # Bottom bar with undo/redo/copy buttons
├── TranslatorControlBar.tsx       # Top bar with settings and language selector
├── TranslatorTextArea.tsx         # Main text input/output area
├── TranslatorClient.tsx           # Main client component (orchestrator)
├── TranslatorInterface.tsx        # Server component wrapper
├── constants.ts                   # Configuration constants
├── types.ts                       # TypeScript interfaces
└── README.md                      # This file
```

## Components

### Server Components

- **TranslatorInterface.tsx** - Main entry point (server component)

### Client Components

#### Main Component

- **TranslatorClient.tsx** - Orchestrates all translator functionality
  - Manages state (text, languages, corrections)
  - Handles translation flow
  - Coordinates child components

#### UI Components

- **TranslatorControlBar.tsx** - Top control panel
  - Character counter
  - Corrections toggle
  - Language selector

- **TranslatorTextArea.tsx** - Text input/output
  - Auto-focus on mount
  - Loading indicator
  - Error display

- **TranslatorActionBar.tsx** - Bottom action panel
  - Undo/Redo buttons
  - Copy button

#### Sub-components

- **CorrectionsToggle.tsx** - Switch for corrections-only mode
- **LanguageSelector.tsx** - Language dropdowns with swap button

### Custom Hooks

- **useTranslation.ts** - Translation API integration
  - Handles API calls
  - Loading states
  - Error handling

- **useHistory.ts** - Undo/Redo functionality
  - History state management
  - Undo/redo operations
  - History limit enforcement

### Configuration

- **constants.ts** - Centralized configuration
  - API URL and key
  - Language options
  - Limits and timing values

- **types.ts** - TypeScript type definitions
  - Interfaces
  - Type aliases

## Features

✅ API-based translation with debouncing (1s)
✅ Real-time typing without lag
✅ Undo/Redo with history (50 states)
✅ Copy to clipboard
✅ Language swapping
✅ Corrections-only mode
✅ Character counter (5000 limit)
✅ Loading indicators
✅ Error handling
✅ Server-side main component
✅ Modular, testable architecture

## Data Flow

1. User types → `TranslatorClient` updates state
2. After 1s debounce → `useTranslation` hook calls API
3. Translation complete → Display updates (when not typing)
4. User clicks undo → `useHistory` hook restores previous state
5. User clicks copy → Clipboard API copies text

## Benefits of This Structure

1. **Separation of Concerns** - Each component has a single responsibility
2. **Reusability** - Components and hooks can be used independently
3. **Testability** - Small, focused units are easier to test
4. **Maintainability** - Changes are isolated to specific files
5. **Type Safety** - Centralized types ensure consistency
6. **Configuration** - Constants are easily modified in one place
7. **Server-First** - Main component is server-side for better performance
