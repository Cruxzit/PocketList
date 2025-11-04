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
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TodoScreen() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const addTask = () => {
    if (task.trim() === '') return;
    
    const newTask = {
      id: Date.now().toString(),
      text: task,
      completed: false,
    };
    
    setTasks([...tasks, newTask]);
    setTask('');
  };

  const removeTask = (id) => {
    setTasks(tasks.filter(item => item.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const renderTask = ({ item, index }) => (
    <View style={[styles.taskItem, isDark && styles.taskItemDark]}>
      <TouchableOpacity 
        onPress={() => toggleComplete(item.id)}
        style={styles.checkboxContainer}
      >
        <View style={[
          styles.checkbox, 
          isDark && styles.checkboxDark,
          item.completed && styles.checkboxChecked
        ]}>
          {item.completed && (
            <Ionicons name="checkmark" size={20} color="#fff" />
          )}
        </View>
      </TouchableOpacity>
      
      <Text style={[
        styles.taskText, 
        isDark && styles.textDark,
        item.completed && styles.taskTextCompleted
      ]}>
        {item.text}
      </Text>
      
      <TouchableOpacity 
        onPress={() => removeTask(item.id)}
        style={styles.deleteButton}
      >
        <Ionicons 
          name="trash-outline" 
          size={22} 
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
      <View style={styles.header}>
        <Text style={[styles.headerTitle, isDark && styles.textDark]}>
          My Tasks
        </Text>
        <View style={styles.counterBadge}>
          <Text style={styles.counterText}>{tasks.length}</Text>
        </View>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={[styles.input, isDark && styles.inputDark]}
          placeholder="Enter a new task..."
          placeholderTextColor={isDark ? '#999' : '#aaa'}
          value={task}
          onChangeText={setTask}
          onSubmitEditing={addTask}
        />
        <TouchableOpacity 
          style={[styles.addButton, task.trim() === '' && styles.addButtonDisabled]}
          onPress={addTask}
          activeOpacity={0.8}
        >
          <Ionicons name="add-circle" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        renderItem={renderTask}
        keyExtractor={item => item.id}
        style={styles.list}
        contentContainerStyle={tasks.length === 0 ? styles.emptyList : styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons 
              name="clipboard-outline" 
              size={80} 
              color={isDark ? '#444' : '#ddd'} 
            />
            <Text style={[styles.emptyText, isDark && styles.textDark]}>
              No tasks yet
            </Text>
            <Text style={[styles.emptySubtext, isDark && styles.emptySubtextDark]}>
              Add your first task to get started!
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
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  counterBadge: {
    backgroundColor: '#0a7ea4',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
    minWidth: 32,
    alignItems: 'center',
  },
  counterText: {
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
    backgroundColor: '#0a7ea4',
    borderRadius: 12,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#0a7ea4',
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
  taskItem: {
    flexDirection: 'row',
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
  taskItemDark: {
    backgroundColor: '#1e1e1e',
    borderColor: '#333',
  },
  checkboxContainer: {
    marginRight: 12,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#0a7ea4',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  checkboxDark: {
    borderColor: '#4db8e8',
  },
  checkboxChecked: {
    backgroundColor: '#0a7ea4',
    borderColor: '#0a7ea4',
  },
  taskText: {
    flex: 1,
    fontSize: 16,
    color: '#2c3e50',
    lineHeight: 22,
  },
  taskTextCompleted: {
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
