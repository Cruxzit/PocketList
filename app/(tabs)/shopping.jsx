import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useData } from '../../context/DataContext';

export default function ShoppingScreen() {
  const [item, setItem] = useState('');
  const { shoppingList, setShoppingList } = useData();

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
        item.checked && styles.itemCardChecked
      ]}>
        <View style={styles.itemContent}>
          <View style={[
            styles.checkCircle,
            item.checked && styles.checkCircleChecked
          ]}>
          </View>
          <Text style={[
            styles.itemText, 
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
            color="#ff6b6b" 
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>
            Shopping List
          </Text>
          <Text style={styles.headerSubtitle}>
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
          style={styles.input}
          placeholder="Add item to your list..."
          placeholderTextColor="#666"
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
              color="#3a3a3a" 
            />
            <Text style={styles.emptyText}>
              Your cart is empty
            </Text>
            <Text style={styles.emptySubtext}>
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
    backgroundColor: '#1a1a1a',
    padding: 20,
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
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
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
    backgroundColor: '#E66237',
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
    backgroundColor: '#2a2a2a',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#3a3a3a',
    color: '#fff',
  },
  addButton: {
    backgroundColor: '#E66237',
    borderRadius: 12,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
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
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#3a3a3a',
  },
  itemCardChecked: {
    backgroundColor: '#2a3a2a',
    borderColor: '#E66237',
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
    borderColor: '#E66237',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  checkCircleChecked: {
    backgroundColor: '#6bcf7f',
    borderColor: '#6bcf7f',
  },
  itemText: {
    flex: 1,
    fontSize: 16,
    color: '#fff',
    lineHeight: 22,
  },
  itemTextChecked: {
    textDecorationLine: 'line-through',
    color: '#666',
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
    color: '#888',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 15,
    color: '#666',
    marginTop: 8,
  },
});
