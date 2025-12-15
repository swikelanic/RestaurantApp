import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

interface FoodItemCardProps {
  item: {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
  };
  onPress: () => void;
}

export default function FoodItemCard({ item, onPress }: FoodItemCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
        <Text style={styles.price}>${item.price.toFixed(2)}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    padding: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "#fff",
    elevation: 2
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
    fontWeight: "bold",
    marginBottom: 3
  },
  description: {
    fontSize: 14,
    color: "#666",
    marginBottom: 3
  },
  price: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#000"
  }
});
