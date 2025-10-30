# 🌙 Dark Mode Implementation

Dark mode has been successfully implemented across the burger app with full theme persistence and system preference detection.

## Features

✅ **Complete Dark Mode Support** across all pages  
✅ **Theme Toggle Button** in the header  
✅ **localStorage Persistence** - remembers user preference  
✅ **System Preference Detection** - respects OS dark mode settings  
✅ **Smooth Transitions** between light and dark themes  
✅ **Consistent Color Palette** using CSS variables  

## How It Works

### 1. Theme Context & Hook

**`src/lib/theme-context.tsx`**
- Provides theme state to entire app via React Context
- Wraps the application in `<ThemeProvider>`

**`src/hooks/useDarkMode.ts`**
- Custom hook that manages dark mode state
- Detects system preference on first load
- Persists user choice to localStorage
- Toggles `dark` class on document root

### 2. Theme Toggle Component

**`src/components/ui/theme-toggle.tsx`**
- Sun/Moon icon button
- Placed in the Header component
- Accessible from all pages

### 3. CSS Variables

**`src/index.css`**
- Light and dark theme variables defined
- Uses Tailwind's `dark:` variant system
- Smooth color transitions

```css
:root {
  --background: 0 0% 100%;
  --foreground: 20 18% 20%;
  --primary: 356 81% 56%;
  /* ... more variables */
}

.dark {
  --background: 222 47% 11%;
  --foreground: 0 0% 95%;
  --primary: 356 81% 56%;
  /* ... dark theme variables */
}
```

### 4. Tailwind Configuration

**`tailwind.config.js`**
```js
export default {
  darkMode: 'class', // Uses class-based dark mode
  // ...
}
```

## Pages with Dark Mode

All pages have been updated with dark mode support:

- ✅ **Home** - Search bar, categories, burger cards
- ✅ **Product Detail** - Product info, spicy slider, buttons
- ✅ **Customize** - Topping selection, side options
- ✅ **Payment** - Order summary, payment methods
- ✅ **Profile** - User information, settings
- ✅ **Support** - Chat interface
- ✅ **Favorites** - Empty state

## Dark Mode Classes

Components use Tailwind's `dark:` variant:

```tsx
// Light background, dark background in dark mode
<div className="bg-white dark:bg-gray-900">

// Light text, lighter text in dark mode
<span className="text-gray-600 dark:text-gray-400">

// Borders adapt to theme
<div className="border-gray-300 dark:border-gray-700">
```

## Usage

### Toggle Dark Mode

Click the sun/moon icon in the header (top right) to toggle between themes.

### Programmatic Control

```tsx
import { useTheme } from '@/lib/theme-context';

function MyComponent() {
  const { isDark, toggle } = useTheme();
  
  return (
    <button onClick={toggle}>
      Current theme: {isDark ? 'Dark' : 'Light'}
    </button>
  );
}
```

### Check Current Theme

```tsx
const { isDark } = useTheme();

if (isDark) {
  // Do something for dark mode
}
```

## Color Scheme

### Light Mode
- **Background:** White (#ffffff)
- **Text:** Dark gray (#3c2f2f)
- **Primary:** Red (#ef2a39)
- **Cards:** White with shadows

### Dark Mode
- **Background:** Dark blue-gray (#1e293b)
- **Text:** Light gray (#f1f5f9)
- **Primary:** Red (#ef2a39) - stays consistent
- **Cards:** Dark gray (#1e293b) without shadows

## Persistence

The theme preference is automatically saved to `localStorage`:

```js
localStorage.setItem('darkMode', 'true' | 'false');
```

On app load, the theme is restored from:
1. localStorage (if user has set a preference)
2. System preference (if no user preference)
3. Defaults to light mode

## Testing Dark Mode

### Manual Testing
1. Click theme toggle button
2. Refresh page - theme should persist
3. Navigate between pages - theme stays consistent

### System Preference
Change your OS dark mode setting:
- **Windows:** Settings > Personalization > Colors > Choose your mode
- **macOS:** System Preferences > General > Appearance
- **Linux:** Varies by desktop environment

## Browser Compatibility

✅ Chrome/Edge (latest)  
✅ Firefox (latest)  
✅ Safari (latest)  
✅ All modern browsers supporting `localStorage` and CSS custom properties

## Future Enhancements

- [ ] Animated theme transition
- [ ] Custom color themes (blue, purple, etc.)
- [ ] Schedule-based automatic switching
- [ ] Per-page theme preferences
- [ ] High contrast mode

---

**Enjoy your new dark mode! 🌙**

