import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const products = [
  { id: '1', name: 'Premium Coffee Bean', price: '$450', description: 'เมล็ดกาแฟคั่วเกรดพรีเมียม หอมเข้มข้น เหมาะสำหรับ Espresso' },
  { id: '2', name: 'Green Tea Powder', price: '$290', description: 'ผงชาเขียวมัทฉะแท้จากญี่ปุ่น 100% ชงง่าย สีสวย' },
  { id: '3', name: 'Oat Milk 1L', price: '$115', description: 'นมข้าวโอ๊ต สูตร Barista ตีฟองนุ่ม รสชาติกลมกล่อม' },
];

export default function MarketScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card}
            onPress={() => router.push({ pathname: '/details', params: item })}
          >
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{item.price}</Text>
            </View>
            <FontAwesome name="angle-right" size={24} color="#ccc" />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: 'white', padding: 20, marginVertical: 8, marginHorizontal: 16, borderRadius: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  price: { fontSize: 14, color: '#f4511e' },
});