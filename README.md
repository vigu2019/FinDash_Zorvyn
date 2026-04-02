# 📈 FinDash

> A premium, interactive Financial Dashboard application built with React, focusing on beautiful UI/UX, seamless data management, and intuitive analytics.

**FinDash** was developed to provide a comprehensive, role-based visual overview of personal or business finances. With a focus on modern "glassmorphism" aesthetics and robust performance, it features everything from high-level summary cards to deep-dive data tables and dynamic charting.

---

## ✨ Key Features

### 📊 Dynamic Visualizations & Analytics
*   **Performance Metrics:** Real-time summary cards tracking Total Balance, Income, and Expenses.
*   **Interactive Charts:** Built with `recharts`, featuring an Area Chart for Balance Trends over time and a Doughnut Chart for categorized expense breakdowns.
*   **Automated Insights:** An intelligent widget that automatically calculates your Highest Spending Category, detects your single Largest Expense, and performs Month-over-Month algorithmic comparisons.

### 🗃️ Robust Data Management
*   **Comprehensive Transaction Table:** A scalable list-view detailing every transaction with badges and color-coded typings.
*   **Advanced Filtering & Sorting:** Instantly search transactions by keyword, filter by Income/Expense type, or click any table header to numerically/alphabetically sort columns.
*   **Export Capabilities:** Download your simulated financial ledger instantly as `.CSV` or raw `.JSON` payloads.

### 🎨 Premium UI & Interactivity
*   **Modern Aesthetics:** Designed entirely from scratch using CSS Variables featuring a vibrant Indigo/Emerald color palette, native Dark Mode, deep hover states, and smooth glassmorphism rendering.
*   **Simulated Backend (Mock API):** Utilizes `DashboardContext` to simulate a real HTTP network matrix, generating realistic loading delays (spinners) and button-disabling states across the application without relying on a real database.
*   **Deep Persistence:** Theme, Role, Currency, and all localized CRUD modifications seamlessly track back to `localStorage`, meaning page refreshes perfectly mimic a persistent database cache.
*   **Localization Support:** Swap dynamically between USD ($), EUR (€), GBP (£), and INR (₹)—all formatting updates strictly system-wide instantly using Javascript's native `Intl.NumberFormat`.

---

## 🛠️ Technology Stack

*   **Core:** React 18
*   **Build Tool:** Vite
*   **Routing:** `react-router-dom`
*   **State Management:** React Context API
*   **Visualizations:** `recharts`
*   **Icons:** `lucide-react`
*   **Styling:** Pure Modern Vanilla CSS (No bulky frameworks)

---

## 🚀 Installation & Setup

To get a local copy up and running, follow these simple steps:

1. **Clone the repository**
   ```bash
   git clone https://github.com/vigu2019/FinDash_Zorvyn.git
   ```

2. **Navigate to the project directory**
   ```bash
   cd FinDash_Zorvyn
   ```

3. **Install the dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173` to view the application!

---

## 🏗️ Project Architecture

The application is modularized to ensure components remain decoupled and highly testable:

*   `/src/context`: Houses `DashboardContext.jsx`, acting as the entire brain. It manages Mock API promises, data persistence, and localization logic.
*   `/src/pages`: Grouped macro-views (`Dashboard`, `Transactions`, `Analytics`, `Settings`) triggered by URL routes.
*   `/src/components/layout`: Structural UI shells like the Sidebar, Header, and responsive mobile nav.
*   `/src/components/dashboard`: Specifically charts, insight widgets, and mathematical summary cards.
*   `/src/components/transactions`: Complex data components like the Sortable Table and the Add/Edit form Modal.

---

## 🧑‍💻 Usage Scenarios (Role Based UI)

FinDash comes equipped with a mock Role-Based Access Control (RBAC) system for demonstration purposes natively built in.

*   **Viewer Mode:** The default view. Users can navigate the dashboard, sort tables, export data, and view charts.
*   **Admin Mode:** Swap to this role using the Top-Right dropdown. This dynamically unlocks the ability to "Add New" transactions, or trigger the Edit/Delete actions nested in the transaction data table.

*Need to reset your testing data? Visit the **Settings** page and trigger the Danger Zone local reset!*
