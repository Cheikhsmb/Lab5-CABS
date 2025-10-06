// app/(tabs)/cart.tsx
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useCart } from '../../contexts/CartContext';
import { Ionicons } from '@expo/vector-icons';

export default function CartScreen() {
  const { cart, updateQuantity, removeFromCart, clearCart, getTotal } = useCart();

  if (cart.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="cart-outline" size={64} color="gray" />
        <Text style={styles.emptyText}>Your cart is empty</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.emoji}>{item.image}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>${item.price.toFixed(2)}</Text>
            </View>
            <View style={styles.controls}>
              <TouchableOpacity onPress={() => updateQuantity(item.id, item.quantity - 1)}>
                <Ionicons name="remove-circle" size={24} color="#ff6f61" />
              </TouchableOpacity>
              <Text style={styles.qty}>{item.quantity}</Text>
              <TouchableOpacity onPress={() => updateQuantity(item.id, item.quantity + 1)}>
                <Ionicons name="add-circle" size={24} color="#ff6f61" />
              </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={() => removeFromCart(item.id)}>
              <Ionicons name="trash" size={24} color="gray" />
            </TouchableOpacity>
          </View>
        )}
      />

      <View style={styles.footer}>
        <Text style={styles.total}>Total: ${getTotal().toFixed(2)}</Text>

        <View style={styles.buttons}>
          <TouchableOpacity style={[styles.btn, { backgroundColor: '#aaa' }]} onPress={clearCart}>
            <Text style={styles.btnText}>Clear</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.btn, { backgroundColor: '#ff6f61' }]}
            onPress={() => Alert.alert('Checkout', `Total: $${getTotal().toFixed(2)}`)}
          >
            <Text style={styles.btnText}>Checkout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: { color: 'gray', marginTop: 8, fontSize: 16 },
  container: { flex: 1, padding: 12 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 10,
  },
  emoji: { fontSize: 36, marginRight: 8 },
  name: { fontWeight: 'bold' },
  price: { color: 'gray' },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  qty: { marginHorizontal: 8, fontWeight: 'bold' },
  footer: { marginTop: 12 },
  total: { fontSize: 18, fontWeight: 'bold', textAlign: 'right', marginBottom: 8 },
  buttons: { flexDirection: 'row', justifyContent: 'space-between' },
  btn: { padding: 12, borderRadius: 8, flex: 1, alignItems: 'center', marginHorizontal: 4 },
  btnText: { color: '#fff', fontWeight: 'bold' },
});
