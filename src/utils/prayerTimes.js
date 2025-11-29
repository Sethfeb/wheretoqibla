import { PrayerTimes as AdhanPrayerTimes, Coordinates, CalculationMethod } from 'adhan';

/**
 * Calculate prayer times for a given location and date
 * @param {number} latitude - Latitude in degrees
 * @param {number} longitude - Longitude in degrees
 * @param {Date} date - Date to calculate prayer times for
 * @returns {Object} Prayer times object with prayer names and times
 */
export function getPrayerTimes(latitude, longitude, date = new Date()) {
  const coordinates = new Coordinates(latitude, longitude);
  const params = CalculationMethod.MuslimWorldLeague();
  
  const prayerTimes = new AdhanPrayerTimes(coordinates, date, params);
  
  return {
    fajr: prayerTimes.fajr,
    sunrise: prayerTimes.sunrise,
    dhuhr: prayerTimes.dhuhr,
    asr: prayerTimes.asr,
    maghrib: prayerTimes.maghrib,
    isha: prayerTimes.isha,
  };
}

/**
 * Get prayer time names in order
 * @returns {Array<string>} Array of prayer names
 */
export function getPrayerNames() {
  return ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
}

/**
 * Get next prayer time
 * @param {Object} prayerTimes - Prayer times object
 * @returns {Object|null} Next prayer name and time, or null if all prayers passed
 */
export function getNextPrayer(prayerTimes) {
  const now = new Date();
  const prayers = [
    { name: 'Fajr', time: prayerTimes.fajr },
    { name: 'Sunrise', time: prayerTimes.sunrise },
    { name: 'Dhuhr', time: prayerTimes.dhuhr },
    { name: 'Asr', time: prayerTimes.asr },
    { name: 'Maghrib', time: prayerTimes.maghrib },
    { name: 'Isha', time: prayerTimes.isha },
  ];
  
  // Find next prayer
  for (const prayer of prayers) {
    if (prayer.time > now) {
      return prayer;
    }
  }
  
  // If all prayers passed, return first prayer of next day
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowPrayers = getPrayerTimes(
    prayerTimes.latitude || 0,
    prayerTimes.longitude || 0,
    tomorrow
  );
  
  return { name: 'Fajr', time: tomorrowPrayers.fajr };
}

