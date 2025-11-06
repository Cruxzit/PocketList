import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';
import { useData } from '../../context/DataContext';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { tasks, shoppingList, themeColor } = useData();
  const router = useRouter();

  // Real data from context
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const pendingTasks = tasks.filter(t => !t.completed).length;
  const shoppingItems = shoppingList.length;
  const checkedShoppingItems = shoppingList.filter(item => item.checked).length;

  const completionRate = totalTasks > 0 
    ? Math.round((completedTasks / totalTasks) * 100) 
    : 0;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Header Section */}
        <View style={styles.headerSection}>
          <Text style={styles.headerTitle}>
          Welcome Back!
          </Text>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <TouchableOpacity 
            style={styles.statCard}
            onPress={() => router.push('/todo?filter=completed')}
            activeOpacity={0.7}
          >
            <Ionicons name="checkmark-done" size={20} color="#8b9dc3" />
            <Text style={styles.statNumber}>{completedTasks}</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.statCard}
            onPress={() => router.push('/todo?filter=pending')}
            activeOpacity={0.7}
          >
            <Ionicons name="time" size={20} color="#deb887" />
            <Text style={styles.statNumber}>{pendingTasks}</Text>
            <Text style={styles.statLabel}>Pending</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.statCard}
            onPress={() => router.push('/shopping')}
            activeOpacity={0.7}
          >
            <Ionicons name="cart" size={20} color="#8fbc8f" />
            <Text style={styles.statNumber}>{shoppingItems}</Text>
            <Text style={styles.statLabel}>Shopping</Text>
          </TouchableOpacity>
        </View>

        {/* Progress Card */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>
              Progress
            </Text>
            <Text style={styles.progressPercentage}>
              {completionRate}%
            </Text>
          </View>
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBarBackground}>
              <View style={[styles.progressBarFill, { width: `${completionRate}%`, backgroundColor: themeColor }]} />
            </View>
          </View>
          <Text style={styles.progressSubtext}>
            {completedTasks} of {totalTasks} tasks completed
          </Text>
        </View>

        {/* Quick Access */}
        <Text style={styles.sectionTitle}>
          Quick Access
        </Text>
        
        <View style={styles.cardsContainer}>
          <TouchableOpacity 
            style={styles.featureCard}
            onPress={() => router.push('/todo')}
            activeOpacity={0.8}
          >
            <View style={styles.cardIconContainer}>
              <Ionicons name="list" size={28} color="#8b9dc3" />
            </View>
            <Text style={styles.cardTitle}>To Do List</Text>
            <Text style={styles.cardDescription}>
              {totalTasks} tasks
            </Text>
            <View style={styles.cardBadge}>
              <Text style={styles.cardBadgeText}>{pendingTasks} pending</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.featureCard}
            onPress={() => router.push('/shopping')}
            activeOpacity={0.8}
          >
            <View style={styles.cardIconContainer}>
              <Ionicons name="cart" size={28} color="#8fbc8f" />
            </View>
            <Text style={styles.cardTitle}>Shopping List</Text>
            <Text style={styles.cardDescription}>
              {shoppingItems} items
            </Text>
            <View style={styles.cardBadge}>
              <Text style={styles.cardBadgeText}>{checkedShoppingItems} bought</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  headerSection: {
    marginBottom: 24,
  },
  greeting: {
    fontSize: 16,
    color: '#999',
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    gap: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  statLabel: {
    fontSize: 12,
    color: '#888',
  },
  progressCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressTitle: {
    fontSize: 16,
    color: '#fff',
  },
  progressPercentage: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  progressBarContainer: {
    marginBottom: 8,
  },
  progressBarBackground: {
    height: 6,
    backgroundColor: '#3a3a3a',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
    // backgroundColor applied inline with themeColor
  },
  progressSubtext: {
    fontSize: 13,
    color: '#888',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  cardsContainer: {
    gap: 16,
  },
  featureCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    padding: 20,
  },
  cardIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#3a3a3a',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 14,
    color: '#888',
    marginBottom: 12,
  },
  cardBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#3a3a3a',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  cardBadgeText: {
    color: '#aaa',
    fontSize: 12,
    fontWeight: '600',
  },
});
