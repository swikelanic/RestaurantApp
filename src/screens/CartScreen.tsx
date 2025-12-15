import React, { useContext } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { CartContext, CartItem } from "../context/CartContext";

export default function CartScreen({ navigation }: any) {
  const { cart, removeFromCart, clearCart, updateQuantity } = useContext(CartContext);

  const getTotal = () =>
    cart.reduce((sum, item) => {
      const extrasPrice = (item.selectedExtras?.length || 0) * 5;
      return sum + (item.price + extrasPrice) * item.quantity;
    }, 0);

  const handleRemove = (id: string) => {
    Alert.alert("Remove Item", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      { text: "Yes", onPress: () => removeFromCart(id) },
    ]);
  };

  const renderItem = ({ item }: { item: CartItem }) => (
    <View style={styles.item}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>

        {item.selectedSide && <Text style={styles.subText}>Side: {item.selectedSide}</Text>}
        {item.selectedDrink && <Text style={styles.subText}>Drink: {item.selectedDrink}</Text>}

        {item.selectedExtras && item.selectedExtras.length > 0 && (
          <Text style={styles.subText}>
            Extras: {item.selectedExtras.join(", ")}
          </Text>
        )}

        <Text style={styles.subText}>Quantity: {item.quantity}</Text>

        <Text style={styles.price}>
          $
          {(
            (item.price + (item.selectedExtras?.length || 0) * 5) *
            item.quantity
          ).toFixed(2)}
        </Text>
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={styles.qtyBtn}
          onPress={() => updateQuantity(item.id, item.quantity + 1)}
        >
          <Text style={styles.btnText}>+</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.qtyBtn}
          onPress={() => item.quantity > 1 && updateQuantity(item.id, item.quantity - 1)}
        >
          <Text style={styles.btnText}>-</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.removeBtn} onPress={() => handleRemove(item.id)}>
          <Text style={styles.btnText}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {cart.length === 0 ? (
        <Text style={styles.emptyText}>Your cart is empty</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item, index) => item.id + index}
            renderItem={renderItem}
          />

          <Text style={styles.total}>Total: ${getTotal().toFixed(2)}</Text>

          <TouchableOpacity style={styles.clearBtn} onPress={clearCart}>
            <Text style={styles.clearText}>Clear Cart</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.checkoutBtn}
            onPress={() => navigation.navigate("Checkout")}
          >
            <Text style={styles.checkoutText}>Proceed to Checkout</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fffaf6" },
  item: { flexDirection: "row", marginBottom: 15, padding: 12, backgroundColor: "#fff", borderRadius: 12 },
  name: { fontWeight: "bold", fontSize: 16, color: "#333" },
  subText: { fontSize: 13, color: "#666" },
  price: { fontWeight: "bold", color: "#ff6347", marginTop: 4 },
  buttons: { justifyContent: "space-between", alignItems: "center" },
  qtyBtn: { width: 30, height: 30, backgroundColor: "#ff6347", borderRadius: 5, justifyContent: "center", alignItems: "center", marginBottom: 5 },
  removeBtn: { backgroundColor: "#ff3b30", padding: 6, borderRadius: 5 },
  btnText: { color: "#fff", fontWeight: "bold" },
  total: { fontSize: 18, fontWeight: "bold", textAlign: "right", marginVertical: 10 },
  clearBtn: { backgroundColor: "#ffa500", padding: 12, borderRadius: 8, marginBottom: 10 },
  clearText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  checkoutBtn: { backgroundColor: "#ff6347", padding: 15, borderRadius: 8 },
  checkoutText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  emptyText: { textAlign: "center", marginTop: 50, color: "#666" },
});
