import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TextInput,
  Button,
  Alert,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import {
  collection,
  getDocs,
  addDoc,
  doc,
  deleteDoc,
  updateDoc,
  Timestamp,
} from "firebase/firestore";
import { db } from "../firebase/config";

interface FoodItem {
  id?: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category?: string;
  sides?: string[];
  drinks?: string[];
  extras?: string[];
}

interface Order {
  id?: string;
  userId: string;
  items: any[];
  total: number;
  address: string;
  status: string;
  createdAt: any;
}

export default function AdminDashboardScreen() {
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [newFood, setNewFood] = useState<FoodItem>({
    name: "",
    description: "",
    price: 0,
    image: "",
    category: "",
    sides: [],
    drinks: [],
    extras: [],
  });

  const [sideOptions] = useState(["Fries", "Salad", "Soup"]);
  const [drinkOptions] = useState(["Coke", "Pepsi", "Water"]);
  const [extraOptions] = useState(["Cheese", "Bacon", "Onion Rings"]);

  useEffect(() => {
    fetchFoods();
    fetchOrders();
  }, []);

  // Fetch foods
  const fetchFoods = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "foods"));
      const foodList: FoodItem[] = [];
      querySnapshot.forEach((doc) => foodList.push({ id: doc.id, ...(doc.data() as FoodItem) }));
      setFoods(foodList);
    } catch (err: any) {
      Alert.alert("Error", err.message);
    }
  };

  // Fetch orders
  const fetchOrders = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "orders"));
      const orderList: Order[] = [];
      querySnapshot.forEach((doc) => orderList.push({ id: doc.id, ...(doc.data() as Order) }));
      setOrders(orderList);
    } catch (err: any) {
      Alert.alert("Error", err.message);
    }
  };

  const toggleItem = (item: string, list: string[] = [], setList: (items: string[]) => void) => {
    if (list.includes(item)) {
      setList(list.filter((i) => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const handleAddFood = async () => {
    if (!newFood.name || !newFood.price || !newFood.image) {
      Alert.alert("Error", "Please fill in at least Name, Price, and Image URL.");
      return;
    }
    try {
      await addDoc(collection(db, "foods"), {
        ...newFood,
        price: parseFloat(newFood.price.toString()),
        createdAt: Timestamp.fromDate(new Date()),
      });
      setNewFood({
        name: "",
        description: "",
        price: 0,
        image: "",
        category: "",
        sides: [],
        drinks: [],
        extras: [],
      });
      fetchFoods();
      Alert.alert("Success", "Food added successfully!");
    } catch (err: any) {
      Alert.alert("Error", err.message);
    }
  };

  const handleDeleteFood = async (id?: string) => {
    if (!id) return;
    Alert.alert("Delete Food", "Are you sure you want to delete this food?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteDoc(doc(db, "foods", id));
            fetchFoods();
          } catch (err: any) {
            Alert.alert("Error", err.message);
          }
        },
      },
    ]);
  };

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 50 }}>
      <Text style={styles.heading}>Admin Dashboard</Text>

      {/* Analytics */}
      <View style={{ marginBottom: 20 }}>
        <Text>Total Orders: {orders.length}</Text>
        <Text>Total Revenue: ${totalRevenue.toFixed(2)}</Text>
      </View>

      {/* Add Food */}
      <Text style={styles.subHeading}>Add New Food</Text>
      <TextInput
        style={styles.input}
        placeholder="Name"
        value={newFood.name}
        onChangeText={(text) => setNewFood({ ...newFood, name: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Description"
        value={newFood.description}
        onChangeText={(text) => setNewFood({ ...newFood, description: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Price"
        keyboardType="numeric"
        value={newFood.price.toString()}
        onChangeText={(text) => setNewFood({ ...newFood, price: parseFloat(text) || 0 })}
      />
      <TextInput
        style={styles.input}
        placeholder="Image URL"
        value={newFood.image}
        onChangeText={(text) => setNewFood({ ...newFood, image: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Category"
        value={newFood.category}
        onChangeText={(text) => setNewFood({ ...newFood, category: text })}
      />

      {/* Multi-select */}
      <Text style={styles.label}>Sides</Text>
      <View style={styles.optionsContainer}>
        {sideOptions.map((side) => (
          <TouchableOpacity
            key={side}
            style={[
              styles.optionBtn,
              newFood.sides?.includes(side) && styles.selectedOption,
            ]}
            onPress={() => toggleItem(side, newFood.sides, (items) => setNewFood({ ...newFood, sides: items }))}
          >
            <Text style={newFood.sides?.includes(side) ? styles.optionTextSelected : styles.optionText}>{side}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Drinks</Text>
      <View style={styles.optionsContainer}>
        {drinkOptions.map((drink) => (
          <TouchableOpacity
            key={drink}
            style={[
              styles.optionBtn,
              newFood.drinks?.includes(drink) && styles.selectedOption,
            ]}
            onPress={() => toggleItem(drink, newFood.drinks, (items) => setNewFood({ ...newFood, drinks: items }))}
          >
            <Text style={newFood.drinks?.includes(drink) ? styles.optionTextSelected : styles.optionText}>{drink}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Extras</Text>
      <View style={styles.optionsContainer}>
        {extraOptions.map((extra) => (
          <TouchableOpacity
            key={extra}
            style={[
              styles.optionBtn,
              newFood.extras?.includes(extra) && styles.selectedOption,
            ]}
            onPress={() => toggleItem(extra, newFood.extras, (items) => setNewFood({ ...newFood, extras: items }))}
          >
            <Text style={newFood.extras?.includes(extra) ? styles.optionTextSelected : styles.optionText}>{extra}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Button title="Add Food" onPress={handleAddFood} color="#ff6347" />

      {/* Existing Foods */}
      <Text style={styles.subHeading}>Existing Foods</Text>
      <FlatList
        data={foods}
        keyExtractor={(item) => item.id || Math.random().toString()}
        renderItem={({ item }) => (
          <View style={styles.foodItem}>
            <Text style={{ fontWeight: "bold" }}>{item.name}</Text>
            <Text>Price: ${item.price.toFixed(2)}</Text>
            <Text>Category: {item.category}</Text>
            <View style={styles.buttons}>
              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => handleDeleteFood(item.id)}
              >
                <Text style={styles.btnText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* Orders */}
      <Text style={styles.subHeading}>Orders</Text>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id || Math.random().toString()}
        renderItem={({ item }) => (
          <View style={styles.foodItem}>
            <Text style={{ fontWeight: "bold" }}>Order ID: {item.id}</Text>
            <Text>Status: {item.status}</Text>
            <Text>Total: ${item.total.toFixed(2)}</Text>
            <Text>Address: {item.address}</Text>
            <Text>Items:</Text>
            {item.items.map((i, idx) => (
              <Text key={idx}>
                {i.name} x{i.quantity}{" "}
                {i.selectedExtras?.length ? `(Extras: ${i.selectedExtras.join(", ")})` : ""}
              </Text>
            ))}
          </View>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fffaf6" },
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 20, color: "#ff6347" },
  subHeading: { fontSize: 18, fontWeight: "bold", marginTop: 20, marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  foodItem: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  buttons: { flexDirection: "row", marginTop: 10 },
  deleteBtn: { backgroundColor: "#ff3b30", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  btnText: { color: "#fff", fontWeight: "bold" },
  label: { fontWeight: "bold", marginBottom: 8, marginTop: 15 },
  optionsContainer: { flexDirection: "row", flexWrap: "wrap", marginBottom: 10 },
  optionBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#ff6347",
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },
  selectedOption: { backgroundColor: "#ff6347" },
  optionText: { color: "#ff6347" },
  optionTextSelected: { color: "#fff" },
});
