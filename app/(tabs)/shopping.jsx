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
      checked: false,
    };
    
    setShoppingList([...shoppingList, newItem]);
    setItem('');
  };

  const removeItem = (id) => {
    setShoppingList(shoppingList.filter(listItem => listItem.id !== id));
  };

  const toggleCheck = (id) => {
    setShoppingList(shoppingList.map(listItem => 
      listItem.id === id ? { ...listItem, checked: !listItem.checked } : listItem
    ));
  };

  const checkedCount = shoppingList.filter(item => item.checked).length;

  const renderItem = ({ item, index }) => (
    <TouchableOpacity 
      onPress={() => toggleCheck(item.id)}
      activeOpacity={0.7}
    >
      <View style={[
        styles.itemCard, 
        isDark && styles.itemCardDark,
        item.checked && styles.itemCardChecked
      ]}>
        <View style={styles.itemContent}>
          <View style={[
            styles.checkCircle,
            isDark && styles.checkCircleDark,
            item.checked && styles.checkCircleChecked
          ]}>
            {item.checked && (
              <Ionicons name="checkmark" size={18} color="#fff" />
            )}
          </View>
          <Text style={[
            styles.itemText, 
            isDark && styles.textDark,
            item.checked && styles.itemTextChecked
          ]}>
            {item.name}
          </Text>
        </View>
        <TouchableOpacity 
          onPress={() => removeItem(item.id)}
          style={styles.deleteButton}
        >
          <Ionicons 
            name="trash-outline" 
            size={22} 
            color={isDark ? '#ff6b6b' : '#e74c3c'} 
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <KeyboardAvoidingView 
      style={[styles.container, isDark && styles.containerDark]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <View>
          <Text style={[styles.headerTitle, isDark && styles.textDark]}>
            Shopping List
          </Text>
          <Text style={[styles.headerSubtitle, isDark && styles.headerSubtitleDark]}>
            {checkedCount} of {shoppingList.length} items bought
          </Text>
        </View>
        <View style={styles.statsContainer}>
          <View style={[styles.statBadge, styles.totalBadge]}>
            <Ionicons name="cart" size={16} color="#fff" />
            <Text style={styles.statText}>{shoppingList.length}</Text>
          </View>
          {checkedCount > 0 && (
            <View style={[styles.statBadge, styles.checkedBadge]}>
              <Ionicons name="checkmark-circle" size={16} color="#fff" />
              <Text style={styles.statText}>{checkedCount}</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={[styles.input, isDark && styles.inputDark]}
          placeholder="Add item to your list..."
          placeholderTextColor={isDark ? '#999' : '#aaa'}
          value={item}
          onChangeText={setItem}
          onSubmitEditing={addItem}
        />
        <TouchableOpacity 
          style={[styles.addButton, item.trim() === '' && styles.addButtonDisabled]}
          onPress={addItem}
          activeOpacity={0.8}
        >
          <Ionicons name="add-circle" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={shoppingList}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        style={styles.list}
        contentContainerStyle={shoppingList.length === 0 ? styles.emptyList : styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons 
              name="basket-outline" 
              size={80} 
              color={isDark ? '#444' : '#ddd'} 
            />
            <Text style={[styles.emptyText, isDark && styles.textDark]}>
              Your cart is empty
            </Text>
            <Text style={[styles.emptySubtext, isDark && styles.emptySubtextDark]}>
              Start adding items to your shopping list!
            </Text>
          </View>
        }
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 20,
  },
  containerDark: {
    backgroundColor: '#121212',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 4,
  },
  headerSubtitleDark: {
    color: '#999',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  statBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  totalBadge: {
    backgroundColor: '#27ae60',
  },
  checkedBadge: {
    backgroundColor: '#3498db',
  },
  statText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 24,
    gap: 12,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  inputDark: {
    backgroundColor: '#1e1e1e',
    color: '#fff',
    borderColor: '#333',
  },
  addButton: {
    backgroundColor: '#27ae60',
    borderRadius: 12,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#27ae60',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  addButtonDisabled: {
    opacity: 0.5,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
  itemCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e8e8e8',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  itemCardDark: {
    backgroundColor: '#1e1e1e',
    borderColor: '#333',
  },
  itemCardChecked: {
    backgroundColor: '#f0f9ff',
    borderColor: '#3498db',
    borderLeftWidth: 4,
  },
  itemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#27ae60',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  checkCircleDark: {
    borderColor: '#4CAF50',
  },
  checkCircleChecked: {
    backgroundColor: '#27ae60',
    borderColor: '#27ae60',
  },
  itemText: {
    flex: 1,
    fontSize: 16,
    color: '#2c3e50',
    lineHeight: 22,
  },
  itemTextChecked: {
    textDecorationLine: 'line-through',
    color: '#95a5a6',
  },
  deleteButton: {
    padding: 8,
    marginLeft: 8,
  },
  emptyList: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#7f8c8d',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 15,
    color: '#95a5a6',
    marginTop: 8,
  },
  emptySubtextDark: {
    color: '#666',
  },
  textDark: {
    color: '#fff',
  },
});
