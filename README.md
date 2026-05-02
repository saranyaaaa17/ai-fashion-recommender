# 👗 ANTIGRAVITY | AI Fashion Recommender

A high-end, production-quality fashion styling application built with **React, TypeScript, and Framer Motion**. This project simulates an AI styling engine using structured logic, providing a premium experience without external API dependencies.

---

## 🚀 Tech Stack
- **Framework**: [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Validation**: [Zod](https://zod.dev/) + [React Hook Form](https://react-hook-form.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## ✨ Premium Features
- **Intelligent Matching**: Simulated AI engine that analyzes occasion keywords to curate outfit sets.
- **The Style Vault**: Persistent favorite system using `localStorage`.
- **Theme Engine**: Seamless transition between sophisticated Light and Dark modes.
- **Responsive Layout**: Designed for an editorial-grade experience on all devices.
- **Recent Inquiries**: Quick access to your style history.
- **Toast Notifications**: Smooth interaction feedback via `Sonner`.

---

## 🛠 Setup Instructions

### 1. Run Locally
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### 2. Build for Production
```bash
npm run build
```

### 3. Deployment
- **Vercel/Netlify**: Connect your GitHub repository and it will auto-detect the Vite configuration.
- **GitHub Pages**: 
  1. Set the `base` in `vite.config.ts` if needed.
  2. Run `npm run build`.
  3. Deploy the `dist` folder.

---

## 📂 Project Structure
- `/src/components`: UI components (SearchForm, OutfitCard, ThemeToggle)
- `/src/data`: The internal fashion dataset (outfits.ts)
- `/src/store`: Global state management with Zustand
- `/src/types`: TypeScript interfaces
- `/src/utils`: The recommendation engine logic

---

*Built with ❤️ for the Build with AI Workshop. 2024.*
