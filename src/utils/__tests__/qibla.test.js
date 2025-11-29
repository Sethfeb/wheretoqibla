import { calculateQiblaBearing, calculateAngleToQibla } from '../qibla';

describe('Qibla Calculations', () => {
  test('calculateQiblaBearing should return correct bearing for known location', () => {
    // Test with New York coordinates (approximately)
    const lat = 40.7128;
    const lon = -74.0060;
    const bearing = calculateQiblaBearing(lat, lon);
    
    // Bearing from New York to Mecca should be approximately 60-70 degrees
    expect(bearing).toBeGreaterThan(50);
    expect(bearing).toBeLessThan(80);
    expect(bearing).toBeGreaterThanOrEqual(0);
    expect(bearing).toBeLessThanOrEqual(360);
  });

  test('calculateQiblaBearing should handle edge cases', () => {
    // Test with location very close to Mecca
    const lat = 21.4225;
    const lon = 39.8262;
    const bearing = calculateQiblaBearing(lat, lon);
    
    // Should return a valid bearing (0-360)
    expect(bearing).toBeGreaterThanOrEqual(0);
    expect(bearing).toBeLessThanOrEqual(360);
  });

  test('calculateAngleToQibla should return correct angle difference', () => {
    const deviceHeading = 90; // East
    const qiblaBearing = 180; // South
    const angle = calculateAngleToQibla(deviceHeading, qiblaBearing);
    
    // Should be 90 degrees difference
    expect(angle).toBe(90);
  });

  test('calculateAngleToQibla should handle wrap-around', () => {
    const deviceHeading = 350;
    const qiblaBearing = 10;
    const angle = calculateAngleToQibla(deviceHeading, qiblaBearing);
    
    // Should handle wrap-around correctly (should be 20 degrees, not 340)
    expect(Math.abs(angle)).toBeLessThan(180);
  });
});

