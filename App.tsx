import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

export default function App() {
  type MenuItem = { name: string; price: string; category: string };

  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [showManager, setShowManager] = useState(false);

  const addItem = () => {
    if (newName.trim() === '' || newPrice.trim() === '' || newCategory.trim() === '') {
      Alert.alert('Please fill in all fields.');
      return;
    }

    const newItem = {
      name: newName,
      price: parseFloat(newPrice).toFixed(2),
      category: newCategory.toLowerCase(),
    };

    setMenuItems([...menuItems, newItem]);
    setNewName('');
    setNewPrice('');
    setNewCategory('');
    Alert.alert('Item added!');
  };

  // GROUP ITEMS BY CATEGORY
  const getItemsByCategory = (category: string) =>
    menuItems.filter((item) => item.category === category.toLowerCase());

  if (showManager) {
    // MANAGE MENU PAGE
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Manage Menu</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter food or drink name"
          value={newName}
          onChangeText={setNewName}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter price (e.g. 25.99)"
          keyboardType="numeric"
          value={newPrice}
          onChangeText={setNewPrice}
        />

        <TextInput
          style={styles.input}
          placeholder="Enter category (e.g. Drink, Starter)"
          value={newCategory}
          onChangeText={setNewCategory}
        />

        <TouchableOpacity style={styles.button} onPress={addItem}>
          <Text style={styles.buttonText}>Add Item</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#ADD8E6', marginTop: 10 }]}
          onPress={() => setShowManager(false)}
        >
          <Text style={styles.buttonText}>Back to Menu</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // MENU PAGE
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chef Christoffel’s Menu</Text>

      <ScrollView style={styles.list}>
        {menuItems.length > 0 ? (
          <>
            {['starter', 'main', 'drink', 'dessert'].map((category) => {
              const items = getItemsByCategory(category);
              if (items.length === 0) return null;

              return (
                <View key={category} style={styles.categoryBox}>
                  <Text style={styles.categoryTitle}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </Text>
                  {items.map((item, index) => (
                    <View key={index} style={styles.itemBox}>
                      <Text style={styles.itemText}>
                        {item.name} - R{item.price}
                      </Text>
                    </View>
                  ))}
                </View>
              );
            })}
          </>
        ) : (
          <Text style={styles.noItems}>No menu items yet.</Text>
        )}
      </ScrollView>

      <TouchableOpacity style={styles.button} onPress={() => setShowManager(true)}>
        <Text style={styles.buttonText}>Go to Manage Menu</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  list: { marginBottom: 20 },
  categoryBox: { marginBottom: 15 },
  categoryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  itemBox: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
  },
  itemText: { fontSize: 16 },
  noItems: { textAlign: 'center', color: 'gray', marginVertical: 10 },
});
