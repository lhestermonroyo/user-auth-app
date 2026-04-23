# User Auth Expo App

A simple Expo React Native app with user authentication (login, signup, protected home screen) using React Context and file-based routing.

---

## Setup Instructions (Summary)

1. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

2. **Start the development server**

   ```bash
   npx expo start --clear
   ```

   - Use the QR code to open on a device, or run in an emulator/simulator.

---

## Implemented Features

- **User Authentication**
  - Signup and login screens with form validation
  - Error handling and feedback for invalid credentials
  - Auth state managed via React Context
  - Session persistence using AsyncStorage

- **Protected Home Screen**
  - Redirects unauthenticated users to login
  - Displays user info (name, email, user ID)
  - Logout functionality

- **Reusable Components**
  - Custom form input, error alert, and loading indicator

- **Navigation**
  - File-based routing with Expo Router
  - Tab navigation structure

- **Keyboard Adaptability**
  - Uses `KeyboardAvoidingView` for smooth keyboard handling on both iOS and Android during form input

---

## Project Structure

- `app/` — Main app screens and routing
- `components/` — Reusable UI components
- `context/` — Auth context provider
- `util/` — Storage utilities
