import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Animated, Dimensions } from 'react-native';
import { Magnetometer } from 'expo-sensors';
import * as Location from 'expo-location';
import { calculateQiblaBearing, calculateAngleToQibla } from '../utils/qibla';

const { width } = Dimensions.get('window');
const COMPASS_SIZE = width * 0.7;

export default function QiblaCompass() {
  const [location, setLocation] = useState(null);
  const [heading, setHeading] = useState(0);
  const [qiblaBearing, setQiblaBearing] = useState(0);
  const [angleToQibla, setAngleToQibla] = useState(0);
  const [subscription, setSubscription] = useState(null);
  const rotation = new Animated.Value(0);

  useEffect(() => {
    initializeLocation();
    startMagnetometer();
    
    return () => {
      if (subscription) {
        subscription.remove();
      }
    };
  }, []);

  useEffect(() => {
    if (location) {
      const bearing = calculateQiblaBearing(location.coords.latitude, location.coords.longitude);
      setQiblaBearing(bearing);
    }
  }, [location]);

  useEffect(() => {
    const angle = calculateAngleToQibla(heading, qiblaBearing);
    setAngleToQibla(angle);
    
    Animated.timing(rotation, {
      toValue: angle,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [heading, qiblaBearing]);

  const initializeLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({});
        setLocation(loc);
      }
    } catch (error) {
      console.error('Error getting location:', error);
    }
  };

  const startMagnetometer = () => {
    Magnetometer.setUpdateInterval(100);
    
    const sub = Magnetometer.addListener((data) => {
      // Calculate heading from magnetometer data
      let heading = Math.atan2(data.y, data.x) * (180 / Math.PI);
      heading = (heading + 360) % 360;
      setHeading(heading);
    });
    
    setSubscription(sub);
  };

  const rotateArrow = rotation.interpolate({
    inputRange: [-180, 180],
    outputRange: ['-180deg', '180deg'],
  });

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Qibla Direction</Text>
      <View style={styles.compassContainer}>
        <View style={[styles.compass, { width: COMPASS_SIZE, height: COMPASS_SIZE }]}>
          {/* Compass circle */}
          <View style={styles.compassCircle}>
            {/* North indicator */}
            <View style={[styles.directionMarker, styles.northMarker]}>
              <Text style={styles.markerText}>N</Text>
            </View>
            
            {/* Qibla arrow */}
            <Animated.View
              style={[
                styles.arrow,
                {
                  transform: [{ rotate: rotateArrow }],
                },
              ]}
            >
              <View style={styles.arrowHead} />
              <View style={styles.arrowBody} />
            </Animated.View>
            
            {/* Center dot */}
            <View style={styles.centerDot} />
          </View>
        </View>
      </View>
      <Text style={styles.distanceText}>
        {location
          ? `Angle to Qibla: ${Math.round(Math.abs(angleToQibla))}°`
          : 'Getting location...'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#ffffff',
    margin: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
  },
  compassContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  compass: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  compassCircle: {
    width: '100%',
    height: '100%',
    borderRadius: COMPASS_SIZE / 2,
    borderWidth: 3,
    borderColor: '#3498db',
    backgroundColor: '#ecf0f1',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  directionMarker: {
    position: 'absolute',
    top: 10,
    width: 40,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  northMarker: {
    top: 10,
  },
  markerText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e74c3c',
  },
  arrow: {
    position: 'absolute',
    width: 4,
    height: COMPASS_SIZE * 0.35,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  arrowHead: {
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 20,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#27ae60',
  },
  arrowBody: {
    width: 4,
    height: COMPASS_SIZE * 0.25,
    backgroundColor: '#27ae60',
    marginTop: -1,
  },
  centerDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#2c3e50',
    position: 'absolute',
  },
  distanceText: {
    marginTop: 20,
    fontSize: 16,
    color: '#7f8c8d',
  },
});

