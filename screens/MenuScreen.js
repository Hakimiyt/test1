import { Text, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FoodCard from '../components/FoodCard';

// Data menu (harga = nombor, bukan string)
const menu = [
  { id: 'A', name: 'Bento Set A', description: 'Chicken Teriyaki Bento', price: 18.9, image: require('../assets/images/set_A.jpeg') },
  { id: 'B', name: 'Bento Set B', description: 'Beef Yakiniku Bento', price: 22.5, image: require('../assets/images/set_B.jpeg') },
  { id: 'C', name: 'Bento Set C', description: 'Salmon Butter Bento', price: 25.0, image: require('../assets/images/set_C.jpeg') },
  { id: 'D', name: 'Bento Set D', description: 'Veggie Tofu Bento', price: 15.0, image: require('../assets/images/set_D.jpeg') },
];

export default function MenuScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <Text style={styles.title}>Menu Bento Express</Text>
      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <FoodCard
            item={item}
            // HANTAR data ke skrin Detail
            onPress={() => navigation.navigate('Detail', { makanan: item })}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#FFFFFF' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
});