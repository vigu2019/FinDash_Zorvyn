# Financial Dashboard Assignment

This is a premium, responsive Financial Dashboard application built with React and Vite. It conforms to all core and optional requirements for the assignment, focusing on high-quality UI/UX, robust state management, and modern aesthetics.

## Features

*   **Dashboard Overview:** Dynamic summary cards for Balance, Income, and Expenses.
*   **Visualizations:** 
    *   *Balance Trend:* An area chart visualizing running balance changes over time.
    *   *Spending Breakdown:* A doughnut chart illustrating expenses by category.
*   **Transactions Section:** A responsive data table with search and filtering by type (Income/Expense). 
*   **Role-Based UI (RBAC):** Simulated roles (Viewer vs. Admin). Admins can add, edit, and delete transactions. Viewers have read-only access.
*   **Insights:** Automated calculations showing highest spending category, largest single expense, and expense-to-income ratio.
*   **Dark/Light Mode:** Full theming support via CSS variables with a glassmorphism aesthetic.
*   **Data Persistence:** Application state (transactions, role, theme) is persisted across reloads using `localStorage`.

## Technology Stack

*   **Framework:** React 18, bootstrapped with Vite for instant server start and lightning-fast HMR.
*   **Styling:** Modern Vanilla CSS using CSS variables (`index.css`), keeping the code lightweight and demonstrating core CSS layout skills (Flexbox/Grid/Responsive design).
*   **State Management:** React Context API + Hooks. It provides clean global state management without the overhead of Redux for a simple application.
*   **Visualizations:** Recharts.
*   **Icons:** Lucide React.

## Setup Instructions

1. **Navigate to the Project Directory**
2. **Install Dependencies**
   ```bash
   npm install
   ```
3. **Start the Development Server**
   ```bash
   npm run dev
   ```
   The application will run locally at `http://localhost:5173`.

## Architecture & Code Structure

*   `src/context/DashboardContext.jsx`: Centralizes all global state (transactions array, current theme, active role, filters). Saves to `localStorage` automatically.
*   `src/components/layout/`: Holds the navigational frame (`Header`, `Sidebar`, `Layout`).
*   `src/components/dashboard/`: Contains the visual read-only components (`SummaryCards`, `TrendChart`, `CategoryChart`, `Insights`).
*   `src/components/transactions/`: Contains the interactive data components (`TransactionList` and `TransactionModal`). Data updates triggered here route through the context provider.
*   `src/index.css`: Defines the global design tokens (colors, spacing, shadows) and base glassmorphism styles.
