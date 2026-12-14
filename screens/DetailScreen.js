import { useState } from 'react';
import { View, Text, Image, TextInput, ScrollView, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../components/CustomButton';

export default function DetailScreen({ route, navigation }) {
  // TERIMA data dari skrin Menu
  const { makanan } = route.params;

  // useState: simpan pilihan pengguna
  const [pedas, setPedas] = useState(1);
  const [kuantiti, setKuantiti] = useState(1);
  const [nota, setNota] = useState('');

  const sahkan = () => {
    Alert.alert('Pesanan Berjaya!', 'Pesanan anda telah disahkan.', [
      {
        text: 'OK',
        // HANTAR data ke skrin Ringkasan
        onPress: () =>
          navigation.navigate('OrderSummary', { makanan, pedas, kuantiti, nota }),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
      >
        <Image source={makanan.image} style={styles.image} resizeMode="cover" />
        <Text style={styles.name}>{makanan.name}</Text>
        <Text style={styles.price}>RM {makanan.price.toFixed(2)}</Text>
        <Text style={styles.description}>{makanan.description}</Text>

        <Text style={styles.label}>Tahap Pedas</Text>
        <View style={styles.row}>
          {[1, 2, 3].map((level) => (
            <View key={level} style={styles.flex1}>
              <CustomButton
                title={'Level ' + level}
                variant={pedas === level ? 'primary' : 'disabled'}
                onPress={() => setPedas(level)}
              />
            </View>
          ))}
        </View>

        <Text style={styles.label}>Kuantiti</Text>
        <View style={styles.row}>
          <View style={styles.flex1}>
            <CustomButton title="-" disabled={kuantiti === 1} onPress={() => setKuantiti(kuantiti - 1)} />
          </View>
          <Text style={styles.qty}>{kuantiti}</Text>
          <View style={styles.flex1}>
            <CustomButton title="+" onPress={() => setKuantiti(kuantiti + 1)} />
          </View>
        </View>

        <Text style={styles.label}>Nota Khas</Text>
        <TextInput
          style={styles.input}
          placeholder="Contoh: kurangkan sos"
          value={nota}
          onChangeText={setNota}
          multiline
        />

        <CustomButton title="Sahkan Pesanan" onPress={sahkan} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#FFFFFF' },
  image: { width: '100%', height: 200, borderRadius: 12 },
  name: { fontSize: 20, fontWeight: 'bold', marginTop: 12 },
  price: { fontSize: 18, fontWeight: '700', color: '#FF8C00', marginTop: 4 },
  description: { fontSize: 14, color: '#666', marginTop: 4 },
  label: { fontSize: 14, fontWeight: '700', marginTop: 16, marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center' },
  flex1: { flex: 1, marginHorizontal: 4 },
  qty: { fontSize: 18, fontWeight: 'bold', width: 40, textAlign: 'center' },
  input: {
    minHeight: 70,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    padding: 10,
    textAlignVertical: 'top',
    marginBottom: 16,
  },
});