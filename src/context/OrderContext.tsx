// src/context/OrderContext.tsx
import React, { createContext, useState, ReactNode, useEffect, useContext } from "react";
import { db } from "../firebase/config";
import { collection, addDoc, getDocs, updateDoc, doc, query, orderBy } from "firebase/firestore";
import { CartContext, CartItem } from "./CartContext";

export interface Order {
  id?: string;
  userId: string;
  items: CartItem[];
  total: number;
  address: string;
  status: "Pending" | "Preparing" | "Out for delivery" | "Delivered";
  createdAt: Date;
}

interface OrderContextProps {
  orders: Order[];
  placeOrder: (items: CartItem[], total: number, address: string, userId: string) => Promise<void>;
  fetchOrders: () => Promise<void>;
  updateOrderStatus: (orderId: string, status: Order["status"]) => Promise<void>;
}

export const OrderContext = createContext<OrderContextProps>({
  orders: [],
  placeOrder: async () => {},
  fetchOrders: async () => {},
  updateOrderStatus: async () => {},
});

interface OrderProviderProps {
  children: ReactNode;
}

export const OrderProvider = ({ children }: OrderProviderProps) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const { clearCart } = useContext(CartContext);

  // Fetch orders from Firestore
  const fetchOrders = async () => {
    try {
      const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);
      const orderList: Order[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...(doc.data() as Omit<Order, "id">),
        createdAt: (doc.data().createdAt as any)?.toDate ? (doc.data().createdAt as any).toDate() : new Date(),
      }));
      setOrders(orderList);
    } catch (err: any) {
      console.error("Error fetching orders:", err.message);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Place a new order
  const placeOrder = async (items: CartItem[], total: number, address: string, userId: string) => {
    try {
      const newOrder: Omit<Order, "id"> = {
        userId,
        items,
        total,
        address,
        status: "Pending",
        createdAt: new Date(),
      };
      await addDoc(collection(db, "orders"), newOrder);
      clearCart();
      fetchOrders();
    } catch (err: any) {
      console.error("Error placing order:", err.message);
    }
  };

  // Update order status
  const updateOrderStatus = async (orderId: string, status: Order["status"]) => {
    try {
      const orderRef = doc(db, "orders", orderId);
      await updateDoc(orderRef, { status });
      setOrders(prev => prev.map(o => (o.id === orderId ? { ...o, status } : o)));
    } catch (err: any) {
      console.error("Error updating order status:", err.message);
    }
  };

  return (
    <OrderContext.Provider value={{ orders, placeOrder, fetchOrders, updateOrderStatus }}>
      {children}
    </OrderContext.Provider>
  );
};
