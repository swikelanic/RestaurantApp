// src/screens/ProfileScreen.tsx
import React, { useContext, useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { db } from "../firebase/config";
import { doc, getDoc, updateDoc } from "firebase/firestore";

interface UserProfile {
  name: string;
  email: string;
  address: string;
  phone: string;
  card?: string;
  [key: string]: any;
}

export default function ProfileScreen() {
  const { user } = useContext(AuthContext);
  const [profile, setProfile] = useState<UserProfile>({ name: "", email: "", address: "", phone: "", card: "" });

  useEffect(() => {
    const fetchProfile = async () => {
      if (user) {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProfile(docSnap.data() as UserProfile);
        }
      }
    };
    fetchProfile();
  }, [user]);

  const handleUpdate = async () => {
    if (!user) return;

    try {
      await updateDoc(doc(db, "users", user.uid), profile as any);
      Alert.alert("Success", "Profile updated successfully!");
    } catch (err: unknown) {
      if (err instanceof Error) {
        Alert.alert("Error", err.message);
      } else {
        Alert.alert("Error", "Something went wrong");
      }
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 20 }}>
      <Text style={styles.title}>Update Profile</Text>

      <Text style={styles.label}>Name</Text>
      <TextInput
        style={styles.input}
        value={profile.name}
        onChangeText={(v: string) => setProfile({ ...profile, name: v })}
      />

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        value={profile.email}
        onChangeText={(v: string) => setProfile({ ...profile, email: v })}
        keyboardType="email-address"
      />

      <Text style={styles.label}>Address</Text>
      <TextInput
        style={styles.input}
        value={profile.address}
        onChangeText={(v: string) => setProfile({ ...profile, address: v })}
      />

      <Text style={styles.label}>Phone</Text>
      <TextInput
        style={styles.input}
        value={profile.phone}
        onChangeText={(v: string) => setProfile({ ...profile, phone: v })}
        keyboardType="phone-pad"
      />

      <Text style={styles.label}>Card Details</Text>
      <TextInput
        style={styles.input}
        value={profile.card}
        onChangeText={(v: string) => setProfile({ ...profile, card: v })}
        keyboardType="number-pad"
        placeholder="xxxx-xxxx-xxxx-xxxx"
      />

      <TouchableOpacity style={styles.button} onPress={handleUpdate}>
        <Text style={styles.buttonText}>Save Changes</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fffaf6",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ff6347",
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: "#333",
    marginBottom: 5,
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#ff6347",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
