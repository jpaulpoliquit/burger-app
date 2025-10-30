# 🚀 Quick Start Guide

## Prerequisites

Make sure you have [Bun](https://bun.sh/) installed:
```bash
curl -fsSL https://bun.sh/install | bash
```

## Installation & Setup

1. **Install dependencies:**
   ```bash
   bun install
   ```

2. **Start development server:**
   ```bash
   bun dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173`

## 📱 Testing the App

### Mobile View (Recommended)
- Open browser DevTools (F12)
- Toggle device toolbar (Ctrl+Shift+M)
- Select iPhone or similar mobile device (430px width ideal)

### Pages to Explore:

1. **Home** (`/`)
   - Browse burgers
   - Click on categories
   - Click on a burger card to view details

2. **Product Detail** (`/product/1`)
   - Adjust spicy level slider
   - Change portion size
   - Click "ORDER NOW"

3. **Customize** (`/customize/1`)
   - Select toppings
   - Choose side options
   - Proceed to payment

4. **Payment** (`/payment`)
   - Choose payment method
   - Complete order

5. **Profile** (`/profile`)
   - View user information
   - Access settings

6. **Support** (`/support`)
   - View chat interface
   - Send messages

7. **Favorites** (`/favorites`)
   - Access from bottom navigation

## 🎨 Design System

### Colors
- **Primary:** `#FF4D6D` (Coral/Pink)
- **Background:** White with subtle pink gradients
- **Text:** Gray scale

### Typography
- **Font:** System fonts (Inter preferred)
- **Sizes:** Tailwind default scale

### Components
All UI components use shadcn/ui:
- `Button` - Primary actions
- `Card` - Content containers
- `Input` - Form inputs
- `Badge` - Labels and tags
- `Avatar` - User profiles
- `Separator` - Dividers

## 📁 Key Files

- `src/App.tsx` - Main router configuration
- `src/pages/` - All page components
- `src/components/layout/` - Header & BottomNav
- `src/components/ui/` - shadcn/ui components
- `src/lib/utils.ts` - Utility functions
- `src/types/index.ts` - TypeScript types
- `tailwind.config.js` - Tailwind configuration

## 🔧 Development Tips

### Adding New Pages
1. Create page in `src/pages/`
2. Add route in `src/App.tsx`
3. Update navigation in `BottomNav.tsx` if needed

### Styling
- Use Tailwind utility classes
- Mobile-first approach
- Use `cn()` helper for conditional classes

### Icons
- Using Lucide React
- Import: `import { IconName } from "lucide-react"`

## 🐛 Troubleshooting

**Port already in use?**
```bash
# Kill process on port 5173
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

**Dependencies not working?**
```bash
rm -rf node_modules bun.lock
bun install
```

**Build errors?**
```bash
bun run lint
```

## 📦 Build for Production

```bash
bun build
```

Output will be in `dist/` directory.

## 🎯 Next Steps

- [ ] Replace emoji placeholders with real images
- [ ] Add shopping cart state management
- [ ] Connect to backend API
- [ ] Add user authentication
- [ ] Implement real payment processing
- [ ] Add order tracking
- [ ] Create admin panel

---

**Enjoy building! 🍔**


