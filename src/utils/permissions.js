import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';

/**
 * Request all necessary permissions for the app
 * @returns {Promise<boolean>} True if all permissions granted
 */
export async function requestPermissions() {
  try {
    // Request location permission
    const { status: locationStatus } = await Location.requestForegroundPermissionsAsync();
    
    // Request notification permission
    const { status: notificationStatus } = await Notifications.requestPermissionsAsync();
    
    return locationStatus === 'granted' && notificationStatus === 'granted';
  } catch (error) {
    console.error('Error requesting permissions:', error);
    return false;
  }
}

