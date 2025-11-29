import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import * as Location from 'expo-location';
import { getPrayerTimes, getPrayerNames, getNextPrayer } from '../utils/prayerTimes';

export default function PrayerTimes() {
  const [prayerTimes, setPrayerTimes] = useState(null);
  const [nextPrayer, setNextPrayer] = useState(null);
  const [location, setLocation] = useState(null);

  useEffect(() => {
    initializeLocation();
    const interval = setInterval(updatePrayerTimes, 60000); // Update every minute
    
    return () => clearInterval(interval);
  }, [location]);

  const initializeLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({});
        setLocation(loc);
        updatePrayerTimes(loc);
      }
    } catch (error) {
      console.error('Error getting location:', error);
    }
  };

  const updatePrayerTimes = (loc = location) => {
    if (!loc) return;
    
    const times = getPrayerTimes(
      loc.coords.latitude,
      loc.coords.longitude
    );
    
    setPrayerTimes(times);
    
    const next = getNextPrayer({
      ...times,
      latitude: loc.coords.latitude,
      longitude: loc.coords.longitude,
    });
    setNextPrayer(next);
  };

  const formatTime = (date) => {
    if (!date) return '--:--';
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const getTimeUntil = (date) => {
    if (!date) return '';
    const now = new Date();
    const diff = date - now;
    
    if (diff < 0) return 'Passed';
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) {
      return `in ${hours}h ${minutes}m`;
    }
    return `in ${minutes}m`;
  };

  const prayerNames = getPrayerNames();

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Prayer Times</Text>
      
      {nextPrayer && (
        <View style={styles.nextPrayerContainer}>
          <Text style={styles.nextPrayerLabel}>Next Prayer:</Text>
          <Text style={styles.nextPrayerName}>{nextPrayer.name}</Text>
          <Text style={styles.nextPrayerTime}>
            {formatTime(nextPrayer.time)} ({getTimeUntil(nextPrayer.time)})
          </Text>
        </View>
      )}
      
      <ScrollView style={styles.prayerList}>
        {prayerTimes && prayerNames.map((name, index) => {
          const key = name.toLowerCase();
          const time = prayerTimes[key];
          const isNext = nextPrayer && nextPrayer.name === name;
          
          return (
            <View
              key={index}
              style={[styles.prayerItem, isNext && styles.prayerItemNext]}
            >
              <Text style={[styles.prayerName, isNext && styles.prayerNameNext]}>
                {name}
              </Text>
              <Text style={[styles.prayerTime, isNext && styles.prayerTimeNext]}>
                {formatTime(time)}
              </Text>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    margin: 20,
    marginTop: 0,
    borderRadius: 15,
    padding: 20,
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
    marginBottom: 15,
  },
  nextPrayerContainer: {
    backgroundColor: '#3498db',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
  },
  nextPrayerLabel: {
    color: '#ffffff',
    fontSize: 14,
    marginBottom: 5,
  },
  nextPrayerName: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  nextPrayerTime: {
    color: '#ffffff',
    fontSize: 18,
  },
  prayerList: {
    flex: 1,
  },
  prayerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  prayerItemNext: {
    backgroundColor: '#e8f5e9',
    borderRadius: 8,
    marginVertical: 5,
    borderBottomWidth: 0,
  },
  prayerName: {
    fontSize: 18,
    color: '#2c3e50',
    fontWeight: '500',
  },
  prayerNameNext: {
    color: '#27ae60',
    fontWeight: 'bold',
  },
  prayerTime: {
    fontSize: 18,
    color: '#7f8c8d',
  },
  prayerTimeNext: {
    color: '#27ae60',
    fontWeight: 'bold',
  },
});

