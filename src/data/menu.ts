// src/data/menu.ts

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: any;
  category: string;
  sides?: string[];
  drinks?: string[];
  extras?: string[];
}

export const menu: FoodItem[] = [
  {
    id: "1",
    name: "Cheeseburger",
    description: "Juicy beef patty with cheese, lettuce & tomato",
    price: 8.99,
    image: require("../../assets/images/Cheeseburger.jpg"),
    category: "Food",
  },
  {
    id: "2",
    name: "Margherita Pizza",
    description: "Classic pizza with fresh mozzarella and basil",
    price: 12.5,
    image: require("../../assets/images/MargheritaPizza.jpg"),
    category: "Food",
  },
  {
    id: "3",
    name: "Coca Cola",
    description: "Refreshing soft drink",
    price: 2.5,
    image: require("../../assets/images/CocaCola.jpg"),
    category: "Drink",
  },
  {
    id: "4",
    name: "Chocolate Cake",
    description: "Rich and moist chocolate cake slice",
    price: 4.0,
    image: require("../../assets/images/ChocolateCake.jpg"), // 👈 MUST MATCH FILE
    category: "Dessert",
  },
  {
    id: "5",
    name: "French Fries",
    description: "Crispy golden fries",
    price: 3.0,
    image: require("../../assets/images/FrenchFries.jpeg"),
    category: "Snack",
  },
];
