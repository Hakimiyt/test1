import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

// Kad makanan: gambar di kiri, nama + keterangan + harga di kanan
export default function FoodCard({ item, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <Image source={item.image} style={styles.image} resizeMode="cover" />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.price}>RM {item.price.toFixed(2)}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', // gambar & teks sebelah-menyebelah
    alignItems: 'center',
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    elevation: 3, // bayang (Android)
    shadowColor: '#000', // bayang (iPhone)
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: { width: 100, height: 100, borderRadius: 10 },
  info: { flex: 1, marginLeft: 14, justifyContent: 'center' },
  name: { fontSize: 16, fontWeight: 'bold' },
  description: { fontSize: 13, color: '#666', marginTop: 2 },
  price: { fontSize: 15, color: '#FF8C00', fontWeight: '600', marginTop: 8 },
});