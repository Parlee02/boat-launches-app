import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Platform,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { supabase } from '../../supabaseClient';

type LaunchType = {
  id: number;
  Name: string;
  Latitude: number;
  Longitude: number;
};

export default function MapScreen() {
  const [launches, setLaunches] = useState<LaunchType[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    loadLaunches();
  }, []);

  async function loadLaunches() {
    const { data, error } = await supabase.from('launches').select('*');

    if (!error && data) {
      setLaunches(data as LaunchType[]);
    }

    setLoading(false);
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" />
          <Text style={styles.loadingText}>Loading launches…</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <MapView
          style={StyleSheet.absoluteFill}
          initialRegion={{
            latitude: 46.5,
            longitude: -66.0,
            latitudeDelta: 4,
            longitudeDelta: 4,
          }}
        >
          {launches.map((launch) => (
            <Marker
              key={launch.id}
              coordinate={{
                latitude: Number(launch.Latitude),
                longitude: Number(launch.Longitude),
              }}
              title={launch.Name}
              onPress={() =>
                router.push({
                  pathname: '/screens/details-screen',
                  params: {
                    launchId: launch.id,
                    name: launch.Name,
                    lat: launch.Latitude,
                    lon: launch.Longitude,
                  },
                })
              }
            />
          ))}
        </MapView>

        {/* Top overlay panel */}
        <View style={styles.topPanel}>
          <Text style={styles.appTitle}>LaunchNB</Text>
          <Text style={styles.appSubtitle}>
            Boat launches across New Brunswick
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F2F2F7', // iOS system grouped background style
  },
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F2F2F7',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 15,
    color: '#6B7280',
  },
  topPanel: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 16 : 32,
    left: 16,
    right: 16,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.94)',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 4,
  },
  appTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  appSubtitle: {
    marginTop: 2,
    fontSize: 13,
    color: '#6B7280',
  },
});
