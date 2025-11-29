import * as Notifications from 'expo-notifications';
import * as Location from 'expo-location';
import { getPrayerTimes } from './prayerTimes';

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

/**
 * Schedule prayer time notifications
 */
export async function schedulePrayerNotifications() {
  try {
    // Cancel existing notifications
    await Notifications.cancelAllScheduledNotificationsAsync();
    
    // Get current location
    const location = await Location.getCurrentPositionAsync({});
    const { latitude, longitude } = location.coords;
    
    // Get prayer times for today
    const today = new Date();
    const prayers = getPrayerTimes(latitude, longitude, today);
    
    const prayerNames = {
      fajr: 'Fajr',
      dhuhr: 'Dhuhr',
      asr: 'Asr',
      maghrib: 'Maghrib',
      isha: 'Isha',
    };
    
    // Schedule notifications for each prayer
    for (const [key, name] of Object.entries(prayerNames)) {
      const prayerTime = prayers[key];
      
      // Only schedule if prayer time is in the future
      if (prayerTime > today) {
        await Notifications.scheduleNotificationAsync({
          content: {
            title: `Prayer Time: ${name}`,
            body: `It's time for ${name} prayer`,
            sound: true,
            priority: Notifications.AndroidNotificationPriority.HIGH,
          },
          trigger: prayerTime,
        });
      }
    }
    
    // Also schedule for tomorrow's Fajr if today's prayers have passed
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowPrayers = getPrayerTimes(latitude, longitude, tomorrow);
    
    if (prayers.isha < today) {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Prayer Time: Fajr',
          body: "It's time for Fajr prayer",
          sound: true,
          priority: Notifications.AndroidNotificationPriority.HIGH,
        },
        trigger: tomorrowPrayers.fajr,
      });
    }
    
    console.log('Prayer notifications scheduled successfully');
  } catch (error) {
    console.error('Error scheduling notifications:', error);
  }
}

