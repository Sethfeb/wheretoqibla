import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Alert, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import QiblaCompass from './src/components/QiblaCompass';
import PrayerTimes from './src/components/PrayerTimes';
import { requestPermissions } from './src/utils/permissions';
import { schedulePrayerNotifications } from './src/utils/notifications';

export default function App() {
  const [hasPermissions, setHasPermissions] = useState(false);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    const granted = await requestPermissions();
    setHasPermissions(granted);
    
    if (granted) {
      await schedulePrayerNotifications();
    } else {
      Alert.alert(
        'Permissions Required',
        'This app needs location and notification permissions to function properly.',
        [{ text: 'OK' }]
      );
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.header}>
        <Text style={styles.title}>Qibla & Prayer Times</Text>
      </View>
      
      {hasPermissions ? (
        <>
          <QiblaCompass />
          <PrayerTimes />
        </>
      ) : (
        <View style={styles.permissionPrompt}>
          <Text style={styles.permissionText}>
            Please grant location and notification permissions in your device settings.
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
    paddingBottom: 20,
    backgroundColor: '#2c3e50',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  permissionPrompt: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  permissionText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
  },
});

