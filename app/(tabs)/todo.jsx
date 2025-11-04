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
    };
    
    setTasks([...tasks, newTask]);
    setTask('');
  };

  const removeTask = (id) => {
    setTasks(tasks.filter(item => item.id !== id));
  };

  const renderTask = ({ item }) => (
    <View style={[styles.taskItem, isDark && styles.taskItemDark]}>
      <Text style={[styles.taskText, isDark && styles.textDark]}>
        {item.text}
      </Text>
      <TouchableOpacity onPress={() => removeTask(item.id)}>
        <Ionicons 
          name="trash-outline" 
          size={24} 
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
          placeholder="Enter a task..."
          placeholderTextColor={isDark ? '#999' : '#666'}
          value={task}
          onChangeText={setTask}
          onSubmitEditing={addTask}
        />
        <TouchableOpacity 
          style={styles.addButton}
          onPress={addTask}
        >
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        renderItem={renderTask}
        keyExtractor={item => item.id}
        style={styles.list}
        contentContainerStyle={tasks.length === 0 && styles.emptyList}
        ListEmptyComponent={
          <Text style={[styles.emptyText, isDark && styles.textDark]}>
            No tasks yet. Add your first task!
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
    marginBottom: 20,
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
    backgroundColor: '#0a7ea4',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  list: {
    flex: 1,
  },
  taskItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  taskItemDark: {
    backgroundColor: '#2a2a2a',
    borderColor: '#444',
  },
  taskText: {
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
