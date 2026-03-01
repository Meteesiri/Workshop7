import { StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.avatar} />
      <Text style={styles.name}>metee Digital</Text>
      <Text style={styles.email}>metee@example.com</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  avatar: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#ddd', marginBottom: 20 },
  name: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  email: { fontSize: 14, color: 'gray' },
});