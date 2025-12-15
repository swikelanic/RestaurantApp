// src/screens/HomeScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
  TextInput,
} from "react-native";
import { menu, FoodItem } from "../data/menu";

const { width } = Dimensions.get("window");

export default function HomeScreen({ navigation }: any) {
  const [foods] = useState<FoodItem[]>(menu);
  const [categories] = useState<string[]>([
    "All",
    ...Array.from(new Set(menu.map((f) => f.category))),
  ]);
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const renderItem = ({ item }: { item: FoodItem }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("FoodDetail", { item })}
    >
      <Image source={item.image} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.price}>${item.price.toFixed(2)}</Text>
      </View>
    </TouchableOpacity>
  );

  // Filter foods by search and category
  const filteredFoods = foods.filter((food) => {
    const matchesSearch = food.name.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory = selectedCategory === "All" || food.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <ScrollView style={styles.container}>
      {/* Greeting */}
      <View style={styles.greetingContainer}>
        <Text style={styles.greetingText}>Good morning!</Text>
        <Text style={styles.greetingSubText}>What would you like to eat today?</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search for food..."
          value={searchText}
          onChangeText={setSearchText}
          style={styles.searchInput}
        />
      </View>

      {/* Categories */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryFilter}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.categoryBtn, selectedCategory === cat && styles.categoryBtnSelected]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text
              style={[styles.categoryText, selectedCategory === cat && styles.categoryTextSelected]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Banner Carousel */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bannerContainer}>
        {foods.slice(0, 5).map((food) => (
          <Image key={food.id} source={food.image} style={styles.bannerImage} />
        ))}
      </ScrollView>

      {/* Food Lists by Category */}
      {categories
        .filter((cat) => cat !== "All")
        .map((category) => (
          <View key={category} style={styles.categorySection}>
            <Text style={styles.categoryTitle}>{category}</Text>
            <FlatList
              data={filteredFoods.filter((food) => food.category === category)}
              renderItem={renderItem}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
            />
          </View>
        ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fffaf6", paddingVertical: 10 },
  greetingContainer: { paddingHorizontal: 15, marginBottom: 15 },
  greetingText: { fontSize: 26, fontWeight: "bold", color: "#ff6347" },
  greetingSubText: { fontSize: 16, color: "#666", marginTop: 4 },
  searchContainer: { paddingHorizontal: 15, marginBottom: 15 },
  searchInput: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 2,
  },
  categoryFilter: { paddingHorizontal: 15, marginBottom: 20 },
  categoryBtn: {
    backgroundColor: "#fff",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#ff6347",
  },
  categoryBtnSelected: { backgroundColor: "#ff6347" },
  categoryText: { color: "#ff6347", fontWeight: "bold" },
  categoryTextSelected: { color: "#fff" },
  bannerContainer: { marginBottom: 25, paddingLeft: 15 },
  bannerImage: { width: width * 0.8, height: 150, borderRadius: 15, marginRight: 15 },
  categorySection: { marginBottom: 25 },
  categoryTitle: { fontSize: 22, fontWeight: "bold", marginBottom: 12, color: "#ff6347", paddingLeft: 15 },
  card: {
    width: width * 0.45,
    marginRight: 15,
    backgroundColor: "#fff",
    borderRadius: 15,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  image: { width: "100%", height: 120 },
  info: { padding: 10 },
  name: { fontWeight: "bold", fontSize: 16, marginBottom: 3, color: "#333" },
  description: { fontSize: 12, color: "#666", marginBottom: 5 },
  price: { fontSize: 14, fontWeight: "bold", color: "#ff6347" },
});
