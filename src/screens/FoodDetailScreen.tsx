// src/screens/FoodDetailScreen.tsx
import React, { useState, useContext } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { CartContext, CartItem } from "../context/CartContext";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "FoodDetail">;

interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: any; // changed to 'any' for local require()
  sides?: string[];
  drinks?: string[];
  extras?: string[];
}

export default function FoodDetailScreen({ route, navigation }: Props) {
  const { addToCart } = useContext(CartContext);
  const { item } = route.params as { item: FoodItem };

  const [quantity, setQuantity] = useState<number>(1);
  const [selectedSide, setSelectedSide] = useState<string>(item.sides ? item.sides[0] : "");
  const [selectedDrink, setSelectedDrink] = useState<string>(item.drinks ? item.drinks[0] : "");
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);

  const toggleExtra = (extra: string) => {
    if (selectedExtras.includes(extra)) {
      setSelectedExtras(selectedExtras.filter(e => e !== extra));
    } else {
      setSelectedExtras([...selectedExtras, extra]);
    }
  };

  const getTotalPrice = () => {
    const extrasPrice = selectedExtras.length * 5; // each extra costs $5
    return (item.price + extrasPrice) * quantity;
  };

  const handleAddToCart = () => {
    const cartItem: CartItem = {
      id: item.id,
      name: item.name,
      price: item.price,
      quantity,
      selectedSide,
      selectedDrink,
      selectedExtras
    };
    addToCart(cartItem);
    Alert.alert("Added to Cart", `${item.name} has been added to your cart.`);
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={item.image} style={styles.image} />
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.description}>{item.description}</Text>
      <Text style={styles.price}>${item.price.toFixed(2)}</Text>

      {/* Quantity */}
      <Text style={styles.label}>Quantity</Text>
      <Picker
        selectedValue={quantity}
        onValueChange={(v: number) => setQuantity(v)}
        style={styles.picker}
      >
        {[...Array(10).keys()].map(i => (
          <Picker.Item key={i} label={`${i + 1}`} value={i + 1} />
        ))}
      </Picker>

      {/* Sides */}
      {item.sides && item.sides.length > 0 && (
        <>
          <Text style={styles.label}>Choose a Side</Text>
          <Picker
            selectedValue={selectedSide}
            onValueChange={(v: string) => setSelectedSide(v)}
            style={styles.picker}
          >
            {item.sides.map(side => (
              <Picker.Item key={side} label={side} value={side} />
            ))}
          </Picker>
        </>
      )}

      {/* Drinks */}
      {item.drinks && item.drinks.length > 0 && (
        <>
          <Text style={styles.label}>Choose a Drink</Text>
          <Picker
            selectedValue={selectedDrink}
            onValueChange={(v: string) => setSelectedDrink(v)}
            style={styles.picker}
          >
            {item.drinks.map(drink => (
              <Picker.Item key={drink} label={drink} value={drink} />
            ))}
          </Picker>
        </>
      )}

      {/* Extras */}
      {item.extras && item.extras.length > 0 && (
        <>
          <Text style={styles.label}>Extras ($5 each)</Text>
          <View style={styles.extrasContainer}>
            {item.extras.map(extra => {
              const selected = selectedExtras.includes(extra);
              return (
                <TouchableOpacity
                  key={extra}
                  style={[styles.extraBtn, selected && styles.extraBtnSelected]}
                  onPress={() => toggleExtra(extra)}
                >
                  <Text style={[styles.extraText, selected && styles.extraTextSelected]}>
                    {extra}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </>
      )}

      <Text style={styles.total}>Total: ${getTotalPrice().toFixed(2)}</Text>

      <TouchableOpacity style={styles.addToCartBtn} onPress={handleAddToCart}>
        <Text style={styles.addToCartText}>Add to Cart</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fffaf6" },
  image: { width: "100%", height: 220, borderRadius: 15, marginBottom: 15 },
  name: { fontSize: 22, fontWeight: "bold", marginBottom: 5, color: "#333" },
  description: { fontSize: 14, marginBottom: 10, color: "#666" },
  price: { fontSize: 16, fontWeight: "bold", color: "#ff6347", marginBottom: 15 },
  label: { fontSize: 16, fontWeight: "bold", marginTop: 10, marginBottom: 5 },
  picker: { height: 50, width: "100%", marginBottom: 10 },
  extrasContainer: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 15 },
  extraBtn: {
    borderWidth: 1,
    borderColor: "#ff6347",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    margin: 3
  },
  extraBtnSelected: { backgroundColor: "#ff6347" },
  extraText: { color: "#ff6347", fontWeight: "bold" },
  extraTextSelected: { color: "#fff" },
  total: { fontSize: 18, fontWeight: "bold", marginBottom: 15, textAlign: "right" },
  addToCartBtn: { backgroundColor: "#ff6347", padding: 15, borderRadius: 10, marginBottom: 20 },
  addToCartText: { color: "#fff", fontWeight: "bold", textAlign: "center", fontSize: 16 }
});
