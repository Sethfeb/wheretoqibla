/**
 * Calculate Qibla direction (bearing to Mecca)
 * Mecca coordinates: 21.4225°N, 39.8262°E
 * 
 * @param {number} lat - Current latitude in degrees
 * @param {number} lon - Current longitude in degrees
 * @returns {number} Bearing in degrees (0-360, where 0 is North)
 */
export function calculateQiblaBearing(lat, lon) {
  const meccaLat = 21.4225;
  const meccaLon = 39.8262;
  
  // Convert to radians
  const lat1 = (lat * Math.PI) / 180;
  const lon1 = (lon * Math.PI) / 180;
  const lat2 = (meccaLat * Math.PI) / 180;
  const lon2 = (meccaLon * Math.PI) / 180;
  
  const dLon = lon2 - lon1;
  
  const y = Math.sin(dLon) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
  
  let bearing = Math.atan2(y, x);
  bearing = (bearing * 180) / Math.PI;
  bearing = (bearing + 360) % 360;
  
  return bearing;
}

/**
 * Calculate angle between device heading and Qibla direction
 * @param {number} deviceHeading - Device heading in degrees (0-360)
 * @param {number} qiblaBearing - Qibla bearing in degrees (0-360)
 * @returns {number} Angle difference in degrees (-180 to 180)
 */
export function calculateAngleToQibla(deviceHeading, qiblaBearing) {
  let angle = qiblaBearing - deviceHeading;
  if (angle > 180) angle -= 360;
  if (angle < -180) angle += 360;
  return angle;
}

