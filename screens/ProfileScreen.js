import { Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Ionicons name="person-circle-outline" size={80} color="#FF8C00" />
      <Text style={styles.title}>Profil Pelanggan</Text>
      <Text style={styles.name}>John Doe</Text>
      <Text style={styles.email}>john.doe@gmail.com</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' },
  title: { fontSize: 20, fontWeight: 'bold', marginTop: 8 },
  name: { fontSize: 18, fontWeight: 'bold', marginTop: 16 },
  email: { fontSize: 16, color: '#666', marginTop: 4 },
});