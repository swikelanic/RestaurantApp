// src/screens/OrderScreen.tsx
import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from "react-native";
import { AuthContext } from "../context/AuthContext";
import { db } from "../firebase/config";
import { collection, query, where, getDocs, onSnapshot, orderBy } from "firebase/firestore";

interface OrderItem {
  id?: string;
  name: string;
  quantity: number;
  selectedSide?: string | null;
  selectedDrink?: string | null;
  selectedExtras?: string[];
}

interface Order {
  id?: string;
  userId: string;
  items: OrderItem[];
  total: number;
  address: string;
  status: string;
  createdAt: any;
}

export default function OrderScreen() {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState<Order[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "orders"),
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc")
    );

    // Real-time listener
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const orderList: Order[] = [];
      querySnapshot.forEach((doc) => {
        orderList.push({ id: doc.id, ...(doc.data() as Order) });
      });
      setOrders(orderList);
    });

    return () => unsubscribe();
  }, [user]);

  const onRefresh = async () => {
    if (!user) return;
    setRefreshing(true);
    try {
      const q = query(
        collection(db, "orders"),
        where("userId", "==", user.uid),
        orderBy("createdAt", "desc")
      );
      const querySnapshot = await getDocs(q);
      const orderList: Order[] = [];
      querySnapshot.forEach((doc) => {
        orderList.push({ id: doc.id, ...(doc.data() as Order) });
      });
      setOrders(orderList);
    } catch (err: any) {
      Alert.alert("Error", err.message);
    }
    setRefreshing(false);
  };

  const renderItem = ({ item }: { item: Order }) => (
    <View style={styles.orderCard}>
      <Text style={styles.orderId}>Order ID: {item.id}</Text>
      <Text>Status: {item.status}</Text>
      <Text>Address: {item.address}</Text>
      <Text>Total: ${item.total.toFixed(2)}</Text>
      <Text style={styles.itemsLabel}>Items:</Text>
      {item.items.map((i, idx) => (
        <Text key={idx} style={styles.itemText}>
          {i.name} x{i.quantity}{" "}
          {i.selectedSide ? `(Side: ${i.selectedSide})` : ""}
          {i.selectedDrink ? `(Drink: ${i.selectedDrink})` : ""}
          {i.selectedExtras && i.selectedExtras.length > 0
            ? `(Extras: ${i.selectedExtras.join(", ")})`
            : ""}
        </Text>
      ))}
      <Text style={styles.createdAt}>
        Ordered on: {item.createdAt?.toDate().toLocaleString() || ""}
      </Text>
    </View>
  );

  return (
    <FlatList
      style={styles.container}
      data={orders}
      keyExtractor={(item) => item.id || Math.random().toString()}
      renderItem={renderItem}
      contentContainerStyle={{ paddingBottom: 20 }}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      ListEmptyComponent={
        <Text style={styles.emptyText}>You have no orders yet.</Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fffaf6",
    padding: 20,
  },
  orderCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#eee",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 2,
  },
  orderId: { fontWeight: "bold", fontSize: 16, marginBottom: 5, color: "#ff6347" },
  itemsLabel: { fontWeight: "bold", marginTop: 10, marginBottom: 5 },
  itemText: { fontSize: 14, marginBottom: 3, color: "#333" },
  createdAt: { fontSize: 12, color: "#666", marginTop: 8 },
  emptyText: { textAlign: "center", marginTop: 50, fontSize: 16, color: "#666" },
});
