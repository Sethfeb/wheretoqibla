import { getPrayerTimes, getPrayerNames, getNextPrayer } from '../prayerTimes';

describe('Prayer Times Calculations', () => {
  test('getPrayerTimes should return all prayer times', () => {
    const lat = 24.7136; // Riyadh, Saudi Arabia
    const lon = 46.6753;
    const times = getPrayerTimes(lat, lon);
    
    expect(times).toHaveProperty('fajr');
    expect(times).toHaveProperty('sunrise');
    expect(times).toHaveProperty('dhuhr');
    expect(times).toHaveProperty('asr');
    expect(times).toHaveProperty('maghrib');
    expect(times).toHaveProperty('isha');
    
    // All times should be Date objects
    expect(times.fajr).toBeInstanceOf(Date);
    expect(times.dhuhr).toBeInstanceOf(Date);
    expect(times.maghrib).toBeInstanceOf(Date);
  });

  test('getPrayerNames should return all prayer names', () => {
    const names = getPrayerNames();
    
    expect(names).toContain('Fajr');
    expect(names).toContain('Dhuhr');
    expect(names).toContain('Asr');
    expect(names).toContain('Maghrib');
    expect(names).toContain('Isha');
    expect(names.length).toBe(6);
  });

  test('getNextPrayer should return next prayer time', () => {
    const lat = 24.7136;
    const lon = 46.6753;
    const times = getPrayerTimes(lat, lon);
    
    const next = getNextPrayer({
      ...times,
      latitude: lat,
      longitude: lon,
    });
    
    expect(next).toHaveProperty('name');
    expect(next).toHaveProperty('time');
    expect(next.time).toBeInstanceOf(Date);
  });
});

