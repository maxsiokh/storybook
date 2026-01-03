````markdown
# React Component Library - Storybook Demo

This project is a small **React component library** demonstrated via **Storybook**.  
It includes three reusable UI components with multiple states and props.

---

## 🚀 Components

### 1. Input

- Multi-type input (`text`, `password`, `number`)
- Password visibility toggle
- Clearable input (X button to clear value)
- Stories show:
  - Text input
  - Password input with toggle
  - Number input
  - Clearable and non-clearable variants

### 2. Toast

- Notification toast at bottom-right
- Auto-dismiss after a specified duration
- Optional manual close button
- Types: `success`, `error`, `info`, `warning`
- Stories show:
  - Different types
  - Custom durations
  - Closable variants

### 3. Sidebar Menu

- Slides in from the right
- Supports nested menus (accordion style)
- Closes when clicking on the backdrop
- Stories show:
  - 1-level menu
  - 2-level nested menu
  - Open/closed states

---

## ⚙️ Setup & Running

### 1. Install dependencies

```bash
npm install
```
````

### 2. Run Storybook

```bash
npm run storybook
```

- Open in browser: `http://localhost:6006`
- You will see all components in their interactive stories.

### 3. Run the React app (optional)

```bash
npm run dev
```

- Runs the main React app (if implemented) at `http://localhost:5173`

---

## 📝 Folder Structure

```
src/
├── components/
│   ├── Input/
│   ├── Toast/
│   └── SidebarMenu/
├── index.ts
└── main.tsx
```

- Each component has:
  - Component file (`*.tsx`)
  - Type definitions (`*.types.ts`)
  - CSS Modules (`*.module.css`)
  - Storybook story (`*.stories.tsx`)

---

## 💡 Notes

- TypeScript used for type safety
- CSS Modules for styling
- Functional components with hooks
- Storybook shows interactive variations of all components
