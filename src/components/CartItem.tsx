import React, { useContext } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, Button } from "react-native";
import { CartContext } from "../context/CartContext";

interface CartItemProps {
  item: {
    id: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
  };
}

export default function CartItem({ item }: CartItemProps) {
  const { removeFromCart, updateQuantity } = useContext(CartContext);

  const handleIncrease = () => updateQuantity(item.id, item.quantity + 1);
  const handleDecrease = () => {
    if (item.quantity > 1) updateQuantity(item.id, item.quantity - 1);
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>${(item.price * item.quantity).toFixed(2)}</Text>
        <View style={styles.quantityContainer}>
          <TouchableOpacity onPress={handleDecrease} style={styles.quantityButton}>
            <Text style={styles.quantityText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.quantityNumber}>{item.quantity}</Text>
          <TouchableOpacity onPress={handleIncrease} style={styles.quantityButton}>
            <Text style={styles.quantityText}>+</Text>
          </TouchableOpacity>
        </View>
        <Button title="Remove" onPress={() => removeFromCart(item.id)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 10,
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "#fff"
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 10
  },
  info: {
    flex: 1,
    justifyContent: "space-between"
  },
  name: {
    fontSize: 16,
    fontWeight: "bold"
  },
  price: {
    fontSize: 14,
    color: "#333"
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5
  },
  quantityButton: {
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginHorizontal: 5
  },
  quantityText: {
    fontSize: 18,
    fontWeight: "bold"
  },
  quantityNumber: {
    fontSize: 16
  }
});
