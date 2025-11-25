import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { supabase } from '../../supabaseClient';

export default function CheckinScreen() {
  const { launchId, name } = useLocalSearchParams<{
    launchId?: string;
    name?: string;
  }>();
  const router = useRouter();

  const [lastWaterbody, setLastWaterbody] = useState('');
  const [originRegion, setOriginRegion] = useState('');
  const [boatType, setBoatType] = useState('');
  const [deconStatus, setDeconStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function submitCheckin() {
    if (!launchId) {
      Alert.alert('Error', 'Missing launch ID.');
      return;
    }

    setSubmitting(true);

    const { error } = await supabase.from('checkins').insert({
      launch_id: Number(launchId),
      last_waterbody: lastWaterbody,
      origin_region: originRegion,
      boat_type: boatType,
      decon_status: deconStatus,
    });

    setSubmitting(false);

    if (error) {
      Alert.alert('Error', 'Could not submit check-in. Please try again.');
      return;
    }

    Alert.alert('Thank you', 'Your check-in has been recorded.', [
      {
        text: 'OK',
        onPress: () => router.back(),
      },
    ]);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.safeArea}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.card}>
            <Text style={styles.title}>{name}</Text>
            <Text style={styles.subtitle}>Check-in details</Text>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Last waterbody visited</Text>
              <TextInput
                value={lastWaterbody}
                onChangeText={setLastWaterbody}
                style={styles.input}
                placeholder="Lake, river, or bay"
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Region of origin</Text>
              <TextInput
                value={originRegion}
                onChangeText={setOriginRegion}
                style={styles.input}
                placeholder="e.g., Fredericton, Halifax"
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Boat type</Text>
              <TextInput
                value={boatType}
                onChangeText={setBoatType}
                style={styles.input}
                placeholder="e.g., Bass boat, kayak"
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Decontamination status</Text>
              <TextInput
                value={deconStatus}
                onChangeText={setDeconStatus}
                style={styles.input}
                placeholder="e.g., Washed today, not washed"
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <TouchableOpacity
              style={[styles.primaryButton, submitting && { opacity: 0.6 }]}
              onPress={submitCheckin}
              disabled={submitting}
            >
              <Text style={styles.primaryButtonText}>
                {submitting ? 'Submitting…' : 'Submit check-in'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => router.back()}
            >
              <Text style={styles.secondaryButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 16,
    justifyContent: 'center',
  },
  card: {
    borderRadius: 20,
    padding: 20,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 6,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    color: '#111827',
  },
  subtitle: {
    marginTop: 4,
    marginBottom: 16,
    fontSize: 14,
    color: '#6B7280',
  },
  fieldGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 4,
  },
  input: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#111827',
    backgroundColor: '#F9FAFB',
  },
  primaryButton: {
    marginTop: 8,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#0A84FF',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    marginTop: 8,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
  },
  secondaryButtonText: {
    color: '#111827',
    fontSize: 15,
    fontWeight: '500',
  },
});
