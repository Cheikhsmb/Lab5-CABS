// app/(tabs)/index.tsx
import { View, Text, FlatList, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { useCart } from '../../contexts/CartContext';

const PRODUCTS = [
  { id: 1, name: 'Apple', price: 1.5, image: '🍎' },
  { id: 2, name: 'Banana', price: 1.0, image: '🍌' },
  { id: 3, name: 'Orange', price: 1.2, image: '🍊' },
  { id: 4, name: 'Grapes', price: 2.5, image: '🍇' },
  { id: 5, name: 'Strawberry', price: 3.0, image: '🍓' },
  { id: 6, name: 'Watermelon', price: 4.0, image: '🍉' },
];

export default function ProductsScreen() {
  const { addToCart } = useCart();

  const handleAdd = (product: any) => {
    addToCart(product);
    Alert.alert('Added!', `${product.name} added to cart`);
  };

  return (
    <FlatList
      data={PRODUCTS}
      keyExtractor={item => item.id.toString()}
      numColumns={2}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.emoji}>{item.image}</Text>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.price}>${item.price.toFixed(2)}</Text>
          <TouchableOpacity style={styles.button} onPress={() => handleAdd(item)}>
            <Text style={styles.buttonText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 10,
  },
  card: {
    flex: 1,
    margin: 8,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  emoji: { fontSize: 48 },
  name: { fontWeight: 'bold', marginTop: 8 },
  price: { color: 'blue', marginVertical: 4 },
  button: {
    backgroundColor: 'blue',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginTop: 8,
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
