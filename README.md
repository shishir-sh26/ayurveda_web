# DoshaTrack - Ayurvedic Health & Dosha Tracker

DoshaTrack is a modern web application designed to help users track their daily health metrics and receive personalized Ayurvedic insights. By analyzing your physical attributes (Prakriti) and daily habits (energy, sleep, diet), the app provides actionable advice to maintain balance and prevent disease.

## 🌟 Features

- **Ayurvedic Profile Assessment**: Tracks users' Prakriti (Vata, Pitta, Kapha) and physical attributes.
- **Daily Health Logging**: Log energy levels, sleep quality, routine, and food intake.
- **AI-Powered Insights**: Uses **Google Gemini 2.5 Flash** to analyze logs and provide personalized, science-backed Ayurvedic recommendations.
- **Weekly Plan & History**: View past logs and track health trends over the last 7 days.
- **Authentication**: Secure Sign-Up and Login using **Firebase Auth** (Email/Password & Google Sign-In).
- **Data Persistence**: All user profiles and logs are stored securely in **Firestore**.
- **Dark Mode**: Fully responsive UI with a toggleable Dark/Light theme.

## 🛠️ Tech Stack

- **Frontend**: React, TypeScript, Vite
- **Styling**: Tailwind CSS, Lucide React (Icons)
- **State Management**: Zustand
- **Backend / BaaS**: Firebase (Auth, Firestore)
- **AI Integration**: Google Gemini API (`gemini-2.5-flash`)
- **Routing**: React Router DOM

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/ALPHATHON-2026/solvathon.git
    cd solvathon
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    Create a `.env` file in the root directory and add your Firebase and Gemini API keys:

    ```env
    VITE_FIREBASE_API_KEY=your_firebase_api_key
    VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
    VITE_FIREBASE_PROJECT_ID=your_project_id
    VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
    VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
    VITE_FIREBASE_APP_ID=your_app_id
    VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id

    VITE_GEMINI_API_KEY=your_gemini_api_key
    ```

4.  **Run the development server:**

    ```bash
    npm run dev
    ```

5.  Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📂 Project Structure

```
src/
├── components/       # Reusable UI components (Layout, Cards, Buttons)
├── lib/              # Configuration (Firebase, Gemini)
├── pages/            # Page components (Dashboard, Login, Insights, etc.)
├── services/         # API service layer (Auth, Logging, AI)
├── store/            # Global state (Zustand)
└── types/            # TypeScript interfaces
```

## 🔒 Security

- API keys are managed via environment variables.
- **Note**: For a production deployment, consider proxying AI calls through a backend to keep your Gemini API key hidden from the client-side.

## 📄 License

This project is licensed under the MIT License.
