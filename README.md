# Authentication App 🔐

A React Native authentication app built with [Expo](https://expo.dev) featuring secure user management, onboarding flow, and persistent state management.

## Features

- **Secure Authentication Flow** - Sign in and registration with protected routes
- **Onboarding Experience** - Guided first-time user experience
- **Persistent State** - Secure storage using Expo SecureStore
- **Type-Safe State Management** - Zustand store with TypeScript
- **File-Based Routing** - Clean navigation structure with Expo Router

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npx expo start
   ```

3. **Open the app**
   - 📱 **Development build** - [Learn more](https://docs.expo.dev/develop/development-builds/introduction/)
   - 🤖 **Android emulator** - [Setup guide](https://docs.expo.dev/workflow/android-studio-emulator/)
   - 🍎 **iOS simulator** - [Setup guide](https://docs.expo.dev/workflow/ios-simulator/)
   - 📦 **Expo Go** - Scan QR code with [Expo Go app](https://expo.dev/go)

## Project Structure

```
├── app/                    # File-based routing
│   ├── (app)/             # Protected main app screens
│   ├── (auth)/            # Authentication screens
│   ├── onboarding/        # User onboarding flow
│   └── _layout.tsx        # Root navigation layout
├── src/
│   └── hooks/
│       └── use-store.ts   # Zustand auth store
└── assets/                # Fonts, images, etc.
```

## Authentication Flow

The app handles three main user states:

1. **First-time users** → Onboarding screens
2. **Returning users** → Authentication screens
3. **Logged-in users** → Main application

Navigation is automatically managed by route guards based on authentication state.

## State Management

Authentication state is managed with Zustand and persisted securely:

- **Login status** - Tracks user authentication
- **Onboarding progress** - Manages first-time user flow
- **Account creation** - Handles registration process

## Development

### Available Scripts

- `npm start` - Start the development server
- `npm run reset-project` - Reset to blank Expo template
- `npm run android` - Open on Android device/emulator
- `npm run ios` - Open on iOS device/simulator

### Key Files

- `app/_layout.tsx` - Root navigation with authentication guards
- `src/hooks/use-store.ts` - Authentication state management
- `app/(auth)/` - Sign in and registration screens
- `app/onboarding/` - First-time user experience

## Resources

- **[Expo Documentation](https://docs.expo.dev/)** - Complete development guide
- **[Expo Router](https://docs.expo.dev/router/introduction/)** - File-based navigation
- **[Zustand](https://zustand-demo.pmnd.rs/)** - State management library
- **[Expo SecureStore](https://docs.expo.dev/versions/latest/sdk/securestore/)** - Secure storage API

## Community

- **[Expo GitHub](https://github.com/expo/expo)** - Open source platform
- **[Discord Community](https://chat.expo.dev)** - Developer chat and support
- **[Expo Forums](https://forums.expo.dev/)** - Technical discussions

---

Built with ❤️ using Expo and React Native
