# Qibla & Prayer Times App

A cross-platform mobile app for Muslims to find Qibla direction and get prayer time notifications.

## Features

1. **Qibla Compass**: Real-time compass showing the direction to Mecca (Qibla)
2. **Prayer Times**: Daily prayer times (Fajr, Dhuhr, Asr, Maghrib, Isha) based on your location
3. **Prayer Alarms**: Automatic notifications for each prayer time

## Requirements

- Node.js 14+ and npm
- Expo CLI: `npm install -g expo-cli`
- Expo Go app on your mobile device (for testing)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Scan the QR code with Expo Go app (iOS) or Camera app (Android)

## Building for Production

### iOS
```bash
expo build:ios
```

### Android
```bash
expo build:android
```

## Permissions

The app requires:
- **Location**: To calculate Qibla direction and prayer times
- **Notifications**: To send prayer time alarms

## Technical Details

- **Framework**: React Native with Expo
- **Prayer Times Calculation**: Adhan library (Muslim World League method)
- **Location**: Expo Location API
- **Compass**: Expo Sensors (Magnetometer)
- **Notifications**: Expo Notifications API

## Notes

- Prayer times are calculated based on your GPS location
- Qibla direction uses device magnetometer and GPS coordinates
- Notifications are scheduled daily and updated when location changes

