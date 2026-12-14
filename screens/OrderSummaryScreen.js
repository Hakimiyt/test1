import { useState, useEffect } from 'react';
import { View, Text, Image, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../components/CustomButton';

export default function OrderSummaryScreen({ route, navigation }) {
  // TERIMA data dari skrin Detail
  const { makanan, pedas, kuantiti, nota } = route.params;

  const [jumlah, setJumlah] = useState(0);

  // useEffect: kira jumlah harga bila skrin dibuka
  // [makanan, kuantiti] = kira semula jika dua nilai ini berubah
  useEffect(() => {
    setJumlah(makanan.price * kuantiti);
  }, [makanan, kuantiti]);

  const hantar = () => {
    Alert.alert('Pesanan Berjaya!', 'Pesanan bento anda sedang diproses.', [
      { text: 'OK', onPress: () => navigation.popToTop() },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <View style={styles.card}>
        <Image source={makanan.image} style={styles.image} resizeMode="cover" />
        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.label}>Set Bento:</Text>
          <Text style={styles.value}>{makanan.name}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Tahap Pedas:</Text>
          <Text style={styles.value}>Level {pedas}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Kuantiti:</Text>
          <Text style={styles.value}>{kuantiti}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Nota Khas:</Text>
          <Text style={styles.value}>{nota || 'Tiada'}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.totalLabel}>Jumlah Harga:</Text>
          <Text style={styles.totalPrice}>RM {jumlah.toFixed(2)}</Text>
        </View>
      </View>

      <View style={styles.buttons}>
        <CustomButton title="Hantar Pesanan" onPress={hantar} />
        <View style={{ height: 10 }} />
        <CustomButton title="Kembali ke Menu" variant="disabled" onPress={() => navigation.popToTop()} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#FFFFFF' },
  card: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    backgroundColor: '#FFFFFF',
    elevation: 2,
  },
  image: { width: '100%', height: 180, borderRadius: 12 },
  divider: { height: 1, backgroundColor: '#E5E5E5', marginVertical: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  label: { fontSize: 14, color: '#666' },
  value: { fontSize: 14, fontWeight: '600', maxWidth: '60%', textAlign: 'right' },
  totalLabel: { fontSize: 16, fontWeight: 'bold' },
  totalPrice: { fontSize: 18, fontWeight: '800', color: '#FF8C00' },
  buttons: { marginTop: 'auto' },
});