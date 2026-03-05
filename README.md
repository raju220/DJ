
# DJ Snack Corner POS

A modern, mobile-first Point of Sale (POS) system for DJ Snack Corner. This application features a touch-friendly interface, real-time calculations, offline support with auto-sync, and AI-powered inventory management.

## Features

-   **Mobile-First Design**: Optimized for split-screen usage on mobile devices (Cart on top/bottom, Menu on the other side).
-   **Offline Architecture**: Orders are saved locally when offline and automatically synced to the cloud when the connection is restored.
-   **Cloud Sync**: Powered by Firebase Realtime Database for instant menu and order updates across devices.
-   **AI Inventory Assistant**: Generate professional food images for your menu items using Google Gemini AI.
-   **Admin Panel**: comprehensive dashboard for Analytics, Inventory Management, and Receipt Branding.

## Getting Started

### Prerequisites

-   Node.js (v16 or higher)
-   npm (included with Node.js)
-   A Google Cloud Project with Firebase and Gemini API enabled.

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/DJ_SNACKSCORNER.git
    cd DJ_SNACKSCORNER
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  **Environment Setup**:
    Create a file named `.env` in the root directory and add your configuration keys:
    ```env
    # Gemini API Key (Required for AI features)
    API_KEY=your_gemini_api_key

    # Firebase Configuration (Required for Data Sync)
    VITE_FIREBASE_API_KEY=your_firebase_api_key
    VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
    VITE_FIREBASE_DATABASE_URL=https://your_project-default-rtdb.firebaseio.com
    VITE_FIREBASE_PROJECT_ID=your_project_id
    VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
    VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
    VITE_FIREBASE_APP_ID=your_app_id
    ```

4.  Start the development server:
    ```bash
    npm run dev
    ```

## Configuration

### Firebase
The application is configured to use Firebase Realtime Database via environment variables.

### Gemini AI
To use the AI image generation features in the Admin Inventory tab, you must have a valid API Key set in your `.env` file.

## Technologies

-   React 18
-   TypeScript
-   Vite
-   Tailwind CSS
-   Firebase SDK
-   Google GenAI SDK
-   Lucide React (Icons)
