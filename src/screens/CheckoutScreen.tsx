import React, { useContext, useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  FlatList,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import { db } from "../firebase/config";
import { collection, addDoc, Timestamp, doc, getDoc } from "firebase/firestore";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "Checkout">;

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  selectedSide?: string;
  selectedDrink?: string;
  extras?: string[];
}

export default function CheckoutScreen({ navigation }: Props) {
  const { cart, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"Card" | "Cash">("Cash");
  const [cardNumber, setCardNumber] = useState("");

  // Prefill user address if available
  useEffect(() => {
    const fetchUserAddress = async () => {
      if (!user) return;
      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.address) setAddress(data.address);
      }
    };
    fetchUserAddress();
  }, [user]);

  const total = cart.reduce((sum: number, item: CartItem) => {
    const extrasPrice = item.extras ? item.extras.length * 5 : 0;
    return sum + (item.price + extrasPrice) * item.quantity;
  }, 0);

  const handlePlaceOrder = async () => {
    if (!user) {
      Alert.alert("Error", "You must be logged in to place an order.");
      return;
    }
    if (!address) {
      Alert.alert("Error", "Please provide a delivery address.");
      return;
    }
    if (paymentMethod === "Card" && cardNumber.length < 12) {
      Alert.alert("Error", "Please enter a valid card number.");
      return;
    }

    try {
      await addDoc(collection(db, "orders"), {
        userId: user.uid,
        items: cart.map((item: CartItem) => ({
          ...item,
          extras: item.extras || [],
          selectedSide: item.selectedSide || null,
          selectedDrink: item.selectedDrink || null,
        })),
        total,
        address,
        status: "Pending",
        paymentMethod,
        cardNumber: paymentMethod === "Card" ? cardNumber : null,
        createdAt: Timestamp.fromDate(new Date()),
      });

      Alert.alert("Success", "Order placed successfully!");
      clearCart();
      setCardNumber("");

      // ✅ Reset navigation to MainTabs after placing order
      navigation.reset({
        index: 0,
        routes: [{ name: "MainTabs" }],
      });
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Something went wrong";
      Alert.alert("Error", msg);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 20 }}>
      <Text style={styles.heading}>Checkout</Text>

      {cart.length === 0 ? (
        <Text style={styles.empty}>Your cart is empty</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item: CartItem) => item.id}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <Text style={styles.name}>
                  {item.name} x {item.quantity}
                </Text>
                {item.selectedSide && <Text>Side: {item.selectedSide}</Text>}
                {item.selectedDrink && <Text>Drink: {item.selectedDrink}</Text>}
                {item.extras && item.extras.length > 0 && (
                  <Text>Extras: {item.extras.join(", ")}</Text>
                )}
                <Text style={styles.price}>
                  ${((item.price + (item.extras?.length || 0) * 5) * item.quantity).toFixed(2)}
                </Text>
              </View>
            )}
            ListFooterComponent={
              <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>
            }
          />

          <TextInput
            style={styles.input}
            placeholder="Delivery Address"
            value={address}
            onChangeText={setAddress}
          />

          <View style={styles.paymentContainer}>
            <Text style={styles.label}>Payment Method</Text>
            <View style={styles.row}>
              <TouchableOpacity
                style={[styles.paymentBtn, paymentMethod === "Cash" && styles.selectedBtn]}
                onPress={() => setPaymentMethod("Cash")}
              >
                <Text>Cash</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.paymentBtn, paymentMethod === "Card" && styles.selectedBtn]}
                onPress={() => setPaymentMethod("Card")}
              >
                <Text>Card</Text>
              </TouchableOpacity>
            </View>
          </View>

          {paymentMethod === "Card" && (
            <TextInput
              style={styles.input}
              placeholder="Card Number (Test)"
              value={cardNumber}
              keyboardType="numeric"
              onChangeText={setCardNumber}
            />
          )}

          <Button
            title="Place Order"
            onPress={handlePlaceOrder}
            disabled={cart.length === 0 || !address}
            color="#ff6347"
          />
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fffaf6" },
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 20, color: "#ff6347" },
  item: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  name: { fontWeight: "bold", fontSize: 16, color: "#333" },
  price: { fontWeight: "bold", color: "#ff6347", marginTop: 4 },
  total: { fontSize: 18, fontWeight: "bold", marginVertical: 10, textAlign: "right", color: "#333" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 20 },
  empty: { textAlign: "center", marginTop: 50, fontSize: 16, color: "#666" },
  paymentContainer: { marginBottom: 20 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  paymentBtn: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    flex: 1,
    alignItems: "center",
    marginRight: 10,
  },
  selectedBtn: { backgroundColor: "#ff6347", borderColor: "#ff6347", color: "#fff" },
  label: { fontWeight: "bold", marginBottom: 8 },
});
