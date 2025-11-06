import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import { useData } from '../../context/DataContext';

export default function TodoScreen() {
  const [task, setTask] = useState('');
  const { tasks, setTasks, themeColor } = useData();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedPriority, setSelectedPriority] = useState('Medium');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [filter, setFilter] = useState('all');
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const params = useLocalSearchParams();

  // Reset to "all" filter when screen is focused via tab navigation
  useFocusEffect(
    useCallback(() => {
      // Only apply filter from params if it exists, otherwise reset to 'all'
      if (params.filter) {
        setFilter(params.filter);
      } else {
        setFilter('all');
      }
    }, [params.filter])
  );

  // Filter tasks based on selected filter
  const getFilteredTasks = () => {
    let filtered;
    switch(filter) {
      case 'pending':
        filtered = tasks.filter(t => !t.completed);
        break;
      case 'completed':
        filtered = tasks.filter(t => t.completed);
        break;
      default:
        filtered = tasks;
    }
    
    // Sort by date (closest first) then by priority (High -> Medium -> Low)
    return filtered.sort((a, b) => {
      // Compare dates first
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      
      if (dateA.getTime() !== dateB.getTime()) {
        return dateA - dateB; // Ascending order (closest date first)
      }
      
      // If dates are equal, sort by priority
      const priorityOrder = { 'High': 1, 'Medium': 2, 'Low': 3 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
  };

  const filteredTasks = getFilteredTasks();

  const priorities = [
    { label: 'High', color: '#ff6b6b', bgColor: '#3a2a2a' },
    { label: 'Medium', color: '#ffd93d', bgColor: '#3a3a2a' },
    { label: 'Low', color: '#6bcf7f', bgColor: '#2a3a2a' },
  ];

  const addTask = () => {
    if (task.trim() === '') return;
    
    const newTask = {
      id: Date.now().toString(),
      text: task,
      completed: false,
      priority: selectedPriority,
      date: selectedDate,
      createdAt: new Date().toISOString(),
    };
    
    setTasks([newTask, ...tasks]);
    setTask('');
    setModalVisible(false);
    setSelectedPriority('Medium');
  };

  const removeTask = (id) => {
    setTasks(tasks.filter(item => item.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const onDateChange = (event, date) => {
    setShowDatePicker(Platform.OS === 'ios'); // Keep open on iOS
    if (date) {
      const formattedDate = date.toISOString().split('T')[0];
      setSelectedDate(formattedDate);
    }
  };

  const formatDateDisplay = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short',
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getPriorityColor = (priority) => {
    const priorityObj = priorities.find(p => p.label === priority);
    return priorityObj ? priorityObj.color : '#95a5a6';
  };

  const getPriorityBgColor = (priority) => {
    const priorityObj = priorities.find(p => p.label === priority);
    return priorityObj ? priorityObj.bgColor : '#ecf0f1';
  };

  const getGradientColors = (priority) => {
    switch(priority) {
      case 'High': return ['#ff6b6b', '#ee5a6f'];
      case 'Medium': return ['#f39c12', '#e67e22'];
      case 'Low': return ['#667eea', '#764ba2'];
      default: return ['#95a5a6', '#7f8c8d'];
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    const day = date.getDate();
    return `${month} ${day}`;
  };

  const renderTask = ({ item, index }) => {
    const gradient = getGradientColors(item.priority);
    
    return (
      <View style={styles.taskCard}>
        {/* Priority Tag */}
        <View style={styles.taskHeader}>
          <View style={[styles.priorityTag, { backgroundColor: getPriorityBgColor(item.priority) }]}>
            <Text style={[styles.priorityText, { color: getPriorityColor(item.priority) }]}>
              {item.priority}
            </Text>
          </View>
          <Text style={styles.taskDate}>
            {formatDate(item.date)}
          </Text>
        </View>

        {/* Task Content */}
        <TouchableOpacity 
          onPress={() => toggleComplete(item.id)}
          style={styles.taskContent}
          activeOpacity={0.7}
        >
          <View style={styles.taskTextContainer}>
            <View style={[
              styles.checkbox, 
              item.completed && styles.checkboxChecked,
              { borderColor: getPriorityColor(item.priority) }
            ]}>
            </View>
            <Text style={[
              styles.taskText, 
              item.completed && styles.taskTextCompleted
            ]}>
              {item.text}
            </Text>
          </View>
        </TouchableOpacity>

        {/* Task Footer */}
        <View style={styles.taskFooter}>
          <View style={styles.taskStats}>
            <Ionicons 
              name="time-outline" 
              size={14} 
              color="#888" 
            />
            <Text style={styles.taskTime}>
              {new Date(item.createdAt).toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </Text>
          </View>
          <TouchableOpacity 
            onPress={() => removeTask(item.id)}
            style={styles.deleteButton}
          >
            <Ionicons 
              name="trash-outline" 
              size={18} 
              color="#ff6b6b" 
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>
            Tasks Today
          </Text>
          <Text style={styles.headerSubtitle}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </Text>
        </View>
        <View style={styles.headerBadges}>
          <View style={styles.counterBadge}>
            <Text style={styles.counterText}>{tasks.filter(t => !t.completed).length}</Text>
          </View>
        </View>
      </View>

      {/* Filter Buttons */}
      <View style={styles.filterContainer}>
        <TouchableOpacity 
          style={[
            styles.filterButton, 
            filter === 'all' && styles.filterButtonActive,
            filter === 'all' && { borderColor: themeColor }
          ]}
          onPress={() => setFilter('all')}
          activeOpacity={0.7}
        >
          <Text style={[styles.filterButtonText, filter === 'all' && styles.filterButtonTextActive]}>
            All
          </Text>
          <View style={[
            styles.filterBadge, 
            filter === 'all' && styles.filterBadgeActive,
            filter === 'all' && { backgroundColor: themeColor }
          ]}>
            <Text style={[styles.filterBadgeText, filter === 'all' && styles.filterBadgeTextActive]}>
              {tasks.length}
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[
            styles.filterButton, 
            filter === 'pending' && styles.filterButtonActive,
            filter === 'pending' && { borderColor: themeColor }
          ]}
          onPress={() => setFilter('pending')}
          activeOpacity={0.7}
        >
          <Text style={[styles.filterButtonText, filter === 'pending' && styles.filterButtonTextActive]}>
            Pending
          </Text>
          <View style={[
            styles.filterBadge, 
            filter === 'pending' && styles.filterBadgeActive,
            filter === 'pending' && { backgroundColor: themeColor }
          ]}>
            <Text style={[styles.filterBadgeText, filter === 'pending' && styles.filterBadgeTextActive]}>
              {tasks.filter(t => !t.completed).length}
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[
            styles.filterButton, 
            filter === 'completed' && styles.filterButtonActive,
            filter === 'completed' && { borderColor: themeColor }
          ]}
          onPress={() => setFilter('completed')}
          activeOpacity={0.7}
        >
          <Text style={[styles.filterButtonText, filter === 'completed' && styles.filterButtonTextActive]}>
            Completed
          </Text>
          <View style={[
            styles.filterBadge, 
            filter === 'completed' && styles.filterBadgeActive,
            filter === 'completed' && { backgroundColor: themeColor }
          ]}>
            <Text style={[styles.filterBadgeText, filter === 'completed' && styles.filterBadgeTextActive]}>
              {tasks.filter(t => t.completed).length}
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Add Task Button */}
      <TouchableOpacity 
        style={[styles.addTaskButton, { backgroundColor: themeColor }]}
        onPress={() => setModalVisible(true)}
        activeOpacity={0.8}
      >
        <Ionicons name="add-circle" size={24} color="#fff" />
        <Text style={styles.addTaskButtonText}>Add New Task</Text>
      </TouchableOpacity>

      {/* Tasks List */}
      <FlatList
        data={filteredTasks}
        renderItem={renderTask}
        keyExtractor={item => item.id}
        style={styles.list}
        contentContainerStyle={filteredTasks.length === 0 ? styles.emptyList : styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons 
              name="clipboard-outline" 
              size={80} 
              color="#444" 
            />
            <Text style={styles.emptyText}>
              {filter === 'pending' ? 'No pending tasks' : filter === 'completed' ? 'No completed tasks' : 'No tasks yet'}
            </Text>
            <Text style={styles.emptySubtext}>
              {filter === 'all' ? 'Tap the button above to create your first task!' : 'Try a different filter'}
            </Text>
          </View>
        }
      />

      {/* Add Task Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>New Task</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={28} color="#fff" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Task Input */}
              <Text style={styles.label}>Task Description</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="Enter task description..."
                placeholderTextColor="#666"
                value={task}
                onChangeText={setTask}
                multiline
              />

              {/* Priority Selection */}
              <Text style={styles.label}>Priority</Text>
              <View style={styles.priorityContainer}>
                {priorities.map((priority) => (
                  <TouchableOpacity
                    key={priority.label}
                    style={[
                      styles.priorityOption,
                      { borderColor: priority.color },
                      selectedPriority === priority.label && { backgroundColor: priority.bgColor }
                    ]}
                    onPress={() => setSelectedPriority(priority.label)}
                  >
                    <Text style={[
                      styles.priorityOptionText,
                      { color: priority.color },
                      selectedPriority === priority.label && styles.priorityOptionTextSelected
                    ]}>
                      {priority.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Date Input */}
              <Text style={styles.label}>Due Date</Text>
              <TouchableOpacity 
                style={styles.dateButton}
                onPress={() => setShowDatePicker(true)}
              >
                <Ionicons name="calendar-outline" size={20} color="#6bcf7f" />
                <Text style={styles.dateButtonText}>
                  {formatDateDisplay(selectedDate)}
                </Text>
                <Ionicons name="chevron-down" size={20} color="#888" />
              </TouchableOpacity>

              {showDatePicker && (
                <DateTimePicker
                  value={new Date(selectedDate)}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={onDateChange}
                  textColor="#fff"
                  themeVariant="dark"
                />
              )}
            </ScrollView>

            {/* Action Buttons */}
            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => {
                  setModalVisible(false);
                  setTask('');
                  setSelectedPriority('Medium');
                }}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.createButton, task.trim() === '' && styles.createButtonDisabled]}
                onPress={addTask}
                disabled={task.trim() === ''}
              >
                <Text style={styles.createButtonText}>Create Task</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  headerBadges: {
    flexDirection: 'row',
    gap: 8,
  },
  counterBadge: {
    backgroundColor: '#ff6b6b',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    minWidth: 32,
    alignItems: 'center',
  },
  counterText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  filterContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  filterButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2a2a2a',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  filterButtonActive: {
    backgroundColor: '#3a3a3a',
    // borderColor applied inline with themeColor
  },
  filterButtonText: {
    color: '#888',
    fontSize: 14,
    fontWeight: '600',
  },
  filterButtonTextActive: {
    color: '#fff',
  },
  filterBadge: {
    backgroundColor: '#3a3a3a',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    minWidth: 24,
    alignItems: 'center',
  },
  filterBadgeActive: {
    // backgroundColor applied inline with themeColor
  },
  filterBadgeText: {
    color: '#888',
    fontSize: 12,
    fontWeight: 'bold',
  },
  filterBadgeTextActive: {
    color: '#1a1a1a',
  },
  addTaskButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    gap: 8,
    // backgroundColor applied inline with themeColor
  },
  addTaskButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
  taskCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    position: 'relative',
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  priorityTag: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  priorityText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  taskDate: {
    fontSize: 12,
    color: '#888',
    fontWeight: '500',
  },
  taskContent: {
    marginBottom: 12,
  },
  taskTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  checkboxChecked: {
    backgroundColor: '#6bcf7f',
    borderColor: '#6bcf7f',
  },
  taskText: {
    flex: 1,
    fontSize: 15,
    color: '#fff',
    lineHeight: 20,
  },
  taskTextCompleted: {
    textDecorationLine: 'line-through',
    color: '#666',
  },
  taskFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taskStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  taskTime: {
    fontSize: 11,
    color: '#888',
  },
  deleteButton: {
    padding: 8,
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
    fontSize: 18,
    fontWeight: '600',
    color: '#888',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#2a2a2a',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
    marginTop: 16,
  },
  modalInput: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#fff',
    borderWidth: 1,
    borderColor: '#3a3a3a',
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#3a3a3a',
    gap: 8,
  },
  dateButtonText: {
    flex: 1,
    fontSize: 16,
    color: '#fff',
  },
  priorityContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  priorityOption: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
  },
  priorityOptionText: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  priorityOptionTextSelected: {
    fontWeight: 'bold',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  cancelButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#3a3a3a',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  createButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#ff6b6b',
    alignItems: 'center',
  },
  createButtonDisabled: {
    opacity: 0.5,
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  textDark: {
    color: '#fff',
  },
});
