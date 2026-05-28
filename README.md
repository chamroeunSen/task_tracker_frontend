# Orbit Workspaces (Frontend)

This is the responsive frontend web application for Orbit Workspaces—a minimalist, cloud-native project and workflow management system heavily inspired by high-end engineering interfaces.

## 🚀 Features
*   **Dual-Entity Workflow Engine:** Full workspace coordination with projects tracking, sub-task structures, and standalone unassigned items.
*   **Linear-Inspired Interface:** Sleek, high-contrast dark-mode dashboard featuring floating flat components and custom velocity completion bars.
*   **Persistent Task Creation Modal:** Global creation prompt accessible from any viewport hook with smart field-clearing mechanisms.
*   **Atomic State Management:** Complete client-side synchronization binding directly to remote REST endpoints using the native Fetch API.
*   **Mobile-Safe Execution:** Fully responsive navigation panel using collapsible opaque side drawer states.

## 🛠️ Tech Stack
*   **Framework:** React.js (Hooks & Functional Components)
*   **Build Automation Engine:** Vite
*   **Styling Engine:** Tailwind CSS
*   **Typography Framework:** Inter System Type Layouts

## 📋 Prerequisites
Before booting this system, ensure you have:
*   **Node.js v22.x** or higher installed.
*   The **Orbit Workspaces Backend** service deployed or running locally on port 3000.

## ⚙️ Installation and Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/chamroeunSen/task_tracker_frontend.git
   cd task_tracker_frontend
   ```

2. **Install node modules:**
   ```bash
   npm install
   ```

3. **Configure Local Environment Settings:**
   Create an ecosystem `.env` file in the root directory to point requests to your backend server application:
   ```env
   VITE_API_URL=https://onrender.com
   ```

## 🏃 Running the Application

*   **Development Platform:**
    ```bash
    npm run dev
    ```
    The application will mount locally at `http://localhost:5173`.

*   **Production Compilation:**
    ```bash
    npm run build
    ```
    Generates an optimized, minified compilation bundle inside the `/dist` directory, fully prepped for static hosting deployment on **Render.com**.
