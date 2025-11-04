import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  useColorScheme,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ShoppingScreen() {
  const [item, setItem] = useState('');
  const [shoppingList, setShoppingList] = useState([]);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const addItem = () => {
    if (item.trim() === '') return;
    
    const newItem = {
      id: Date.now().toString(),
      name: item,
    };
    
    setShoppingList([...shoppingList, newItem]);
    setItem('');
  };

  const removeItem = (id) => {
    setShoppingList(shoppingList.filter(listItem => listItem.id !== id));
  };

  const renderItem = ({ item }) => (
    <View style={[styles.itemCard, isDark && styles.itemCardDark]}>
      <View style={styles.itemContent}>
        <Ionicons 
          name="cart-outline" 
          size={24} 
          color={isDark ? '#4CAF50' : '#27ae60'} 
        />
        <Text style={[styles.itemText, isDark && styles.textDark]}>
          {item.name}
        </Text>
      </View>
      <TouchableOpacity onPress={() => removeItem(item.id)}>
        <Ionicons 
          name="close-circle" 
          size={28} 
          color={isDark ? '#ff6b6b' : '#e74c3c'} 
        />
      </TouchableOpacity>
    </View>
  );

  return (
    <KeyboardAvoidingView 
      style={[styles.container, isDark && styles.containerDark]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.inputContainer}>
        <TextInput
          style={[styles.input, isDark && styles.inputDark]}
          placeholder="Enter an item..."
          placeholderTextColor={isDark ? '#999' : '#666'}
          value={item}
          onChangeText={setItem}
          onSubmitEditing={addItem}
        />
        <TouchableOpacity 
          style={styles.addButton}
          onPress={addItem}
        >
          <Ionicons name="add" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.counterContainer}>
        <Text style={[styles.counterText, isDark && styles.textDark]}>
          Items: {shoppingList.length}
        </Text>
      </View>

      <FlatList
        data={shoppingList}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        style={styles.list}
        contentContainerStyle={shoppingList.length === 0 && styles.emptyList}
        ListEmptyComponent={
          <Text style={[styles.emptyText, isDark && styles.textDark]}>
            Your shopping list is empty. Start adding items!
          </Text>
        }
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  containerDark: {
    backgroundColor: '#1a1a1a',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 15,
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  inputDark: {
    backgroundColor: '#2a2a2a',
    color: '#fff',
    borderColor: '#444',
  },
  addButton: {
    backgroundColor: '#27ae60',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterContainer: {
    marginBottom: 15,
  },
  counterText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  list: {
    flex: 1,
  },
  itemCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  itemCardDark: {
    backgroundColor: '#2a2a2a',
    borderColor: '#444',
  },
  itemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  itemText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  textDark: {
    color: '#fff',
  },
  emptyList: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
});
