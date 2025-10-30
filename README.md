# Burger App 🍔

> **Demo Project from UXPH 2025 Manila Conference**

A modern, mobile-first food delivery application built with React, TypeScript, and Bun. Inspired by contemporary food delivery app designs, this app features a burger collection where customers can browse, customize, and order their favorite burgers.

This project was showcased at **UXPH 2025 Manila** to demonstrate modern UI/UX principles in food delivery applications.

## Features

- 🏠 **Home Page** - Browse burger collection with categories and search
- 🍔 **Product Details** - View detailed burger information with ratings and descriptions
- ✨ **Customization** - Customize burgers with toppings, sides, and spice levels
- 💳 **Payment** - Secure payment processing with card management
- 👤 **User Profile** - Manage personal information and preferences
- 💬 **Customer Support** - Live chat support for order assistance
- ❤️ **Favorites** - Save and access favorite burgers
- 🌙 **Dark Mode** - Full dark mode support with theme persistence

## Tech Stack

- **Framework:** React 19
- **Language:** TypeScript
- **Build Tool:** Vite
- **Package Manager:** Bun
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Icons:** Lucide React
- **Routing:** React Router v7

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed on your system

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd burger-app
\`\`\`

2. Install dependencies:
\`\`\`bash
bun install
\`\`\`

3. Start the development server:
\`\`\`bash
bun dev
\`\`\`

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `bun dev` - Start development server
- `bun build` - Build for production
- `bun preview` - Preview production build
- `bun lint` - Run ESLint

## Project Structure

\`\`\`
src/
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── layout/          # Layout components (Header, BottomNav)
│   └── features/        # Feature-specific components
├── pages/               # Route pages
│   ├── Home.tsx
│   ├── ProductDetail.tsx
│   ├── Customize.tsx
│   ├── Payment.tsx
│   ├── Profile.tsx
│   ├── Support.tsx
│   └── Favorites.tsx
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
├── types/               # TypeScript type definitions
├── assets/              # Images and icons
└── App.tsx              # Main app with routing
\`\`\`

## Design

This project is inspired by modern food delivery app designs with a focus on:
- Mobile-first responsive design
- Clean and intuitive UI/UX
- Smooth animations and transitions
- Coral/pink accent color (#FF4D6D)
- Card-based layout patterns

## Future Enhancements

- [ ] Backend API integration
- [ ] User authentication
- [ ] Real-time order tracking
- [ ] Payment gateway integration
- [ ] Order history functionality
- [ ] Push notifications
- [ ] Custom theme colors (beyond light/dark)

## License

MIT License - feel free to use this project for learning and personal projects.

## Acknowledgments

Design inspiration from the Figma community and modern food delivery applications.
