# Setup Instructions

## Prerequisites
- Node.js 14+ installed
- npm or yarn package manager
- Expo CLI: `npm install -g expo-cli` or `npm install -g @expo/cli`
- Expo Go app installed on your mobile device (iOS App Store or Google Play Store)

## Installation Steps

1. **Install dependencies:**
```bash
cd /Users/seth/qibla-prayer-times
npm install
```

2. **Start the development server:**
```bash
npm start
```

3. **Run on device:**
   - **iOS**: Press `i` in the terminal or scan QR code with Expo Go app
   - **Android**: Press `a` in the terminal or scan QR code with Camera app
   - **Web**: Press `w` in the terminal

## Testing

Run unit tests:
```bash
npm test
```

## Building for Production

### iOS
```bash
expo build:ios
```

### Android
```bash
expo build:android
```

## Important Notes

1. **Assets Required**: The app requires icon and splash screen images:
   - `assets/icon.png` (1024x1024)
   - `assets/splash.png` (1242x2436)
   - `assets/adaptive-icon.png` (1024x1024 for Android)
   - `assets/favicon.png` (48x48 for web)

2. **Permissions**: On first launch, the app will request:
   - Location permission (for Qibla direction and prayer times)
   - Notification permission (for prayer time alarms)

3. **Device Requirements**:
   - GPS/Location services enabled
   - Magnetometer sensor (for compass)
   - Internet connection (for initial setup, optional for offline use)

