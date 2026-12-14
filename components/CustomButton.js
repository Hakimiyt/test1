import { TouchableOpacity, Text, StyleSheet } from 'react-native';

// Butang yang boleh guna semula.
// props: title (teks), onPress (apa jadi bila tekan), disabled, variant
export default function CustomButton({ title, onPress, disabled, variant }) {
  const kelabu = disabled || variant === 'disabled';

  return (
    <TouchableOpacity
      style={[styles.button, kelabu ? styles.kelabu : styles.oren]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 44, // saiz sentuhan minimum
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  oren: { backgroundColor: '#FF8C00' },
  kelabu: { backgroundColor: '#CCCCCC' },
  text: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },
});