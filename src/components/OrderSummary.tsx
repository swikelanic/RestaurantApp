import React, { useContext } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { CartContext } from "../context/CartContext";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export default function OrderSummary() {
  const { cart } = useContext(CartContext);

  // Calculate total price with type annotations
  const total: number = cart.reduce((sum: number, item: CartItem) => sum + item.price * item.quantity, 0);

  const renderItem = ({ item }: { item: CartItem }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.name}>{item.name} x {item.quantity}</Text>
      <Text style={styles.price}>${(item.price * item.quantity).toFixed(2)}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Order Summary</Text>
      {cart.length === 0 ? (
        <Text style={styles.emptyText}>Your cart is empty</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
          />
          <View style={styles.totalContainer}>
            <Text style={styles.totalText}>Total:</Text>
            <Text style={styles.totalPrice}>${total.toFixed(2)}</Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    backgroundColor: "#fff",
    marginVertical: 10
  },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginVertical: 10
  },
  itemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5
  },
  name: {
    fontSize: 16
  },
  price: {
    fontSize: 16,
    fontWeight: "bold"
  },
  totalContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderColor: "#ddd",
    paddingTop: 10,
    marginTop: 10
  },
  totalText: {
    fontSize: 16,
    fontWeight: "bold"
  },
  totalPrice: {
    fontSize: 16,
    fontWeight: "bold"
  }
});
