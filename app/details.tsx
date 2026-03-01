import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function DetailsScreen() {
  const params = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <View style={styles.imagePlaceholder}>
        <Text style={{ color: '#aaa' }}>Product Image</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.name}>{params.name}</Text>
        <Text style={styles.price}>{params.price}</Text>
        <Text style={styles.description}>{params.description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  imagePlaceholder: { width: '100%', height: 250, backgroundColor: '#eee', alignItems: 'center', justifyContent: 'center' },
  content: { padding: 20 },
  name: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  price: { fontSize: 20, color: '#f4511e', marginBottom: 16, fontWeight: 'bold' },
  description: { fontSize: 16, color: '#444', lineHeight: 24 },
});