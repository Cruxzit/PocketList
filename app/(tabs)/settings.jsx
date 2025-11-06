import { Ionicons } from '@expo/vector-icons';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useData } from '../../context/DataContext';

export default function SettingsScreen() {
  const { tasks, setTasks, shoppingList, setShoppingList, themeColor, setThemeColor } = useData();

  const themeColors = [
    { name: 'Green', color: '#6bcf7f', icon: 'leaf' },
    { name: 'Blue', color: '#4a9eff', icon: 'water' },
    { name: 'Purple', color: '#a855f7', icon: 'sparkles' },
    { name: 'Orange', color: '#ff6b35', icon: 'flame' },
    { name: 'Pink', color: '#ec4899', icon: 'heart' },
  ];

  const clearCompletedTasks = () => {
    Alert.alert(
      'Clear Completed Tasks',
      'Are you sure you want to remove all completed tasks?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            setTasks(tasks.filter(t => !t.completed));
            Alert.alert('Success', 'Completed tasks cleared!');
          },
        },
      ]
    );
  };

  const clearShoppingList = () => {
    Alert.alert(
      'Clear Shopping List',
      'Are you sure you want to remove all shopping items?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            setShoppingList([]);
            Alert.alert('Success', 'Shopping list cleared!');
          },
        },
      ]
    );
  };

  const resetAllData = () => {
    Alert.alert(
      'Reset All Data',
      'This will delete ALL tasks and shopping items. This action cannot be undone!',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            setTasks([]);
            setShoppingList([]);
            Alert.alert('Success', 'All data has been reset!');
          },
        },
      ]
    );
  };

  const totalTasksCreated = tasks.length;
  const completedTasksCount = tasks.filter(t => t.completed).length;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Settings</Text>
          <Text style={styles.headerSubtitle}>Customize your experience</Text>
        </View>

        {/* Theme Colors Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="color-palette" size={22} color="#fff" />
            <Text style={styles.sectionTitle}>Theme Color</Text>
          </View>
          <Text style={styles.sectionDescription}>
            Choose your preferred accent color
          </Text>
          <View style={styles.colorGrid}>
            {themeColors.map((theme) => (
              <TouchableOpacity
                key={theme.color}
                style={[
                  styles.colorOption,
                  { borderColor: theme.color },
                  themeColor === theme.color && styles.colorOptionActive,
                ]}
                onPress={() => setThemeColor(theme.color)}
                activeOpacity={0.7}
              >
                <View style={[styles.colorCircle, { backgroundColor: theme.color }]}>
                  <Ionicons name={theme.icon} size={20} color="#fff" />
                </View>
                <Text style={styles.colorName}>{theme.name}</Text>
                {themeColor === theme.color && (
                  <Ionicons name="checkmark-circle" size={20} color={theme.color} style={styles.checkmark} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Data Management Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="file-tray" size={22} color="#fff" />
            <Text style={styles.sectionTitle}>Data Management</Text>
          </View>

          <TouchableOpacity 
            style={styles.actionButton}
            onPress={clearCompletedTasks}
            activeOpacity={0.7}
          >
            <View style={styles.actionButtonLeft}>
              <Ionicons name="checkmark-done" size={20} color="#4a9eff" />
              <Text style={styles.actionButtonText}>Clear Completed Tasks</Text>
            </View>
            <Text style={styles.actionButtonCount}>{completedTasksCount}</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionButton}
            onPress={clearShoppingList}
            activeOpacity={0.7}
          >
            <View style={styles.actionButtonLeft}>
              <Ionicons name="cart" size={20} color="#a855f7" />
              <Text style={styles.actionButtonText}>Clear Shopping List</Text>
            </View>
            <Text style={styles.actionButtonCount}>{shoppingList.length}</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionButton, styles.dangerButton]}
            onPress={resetAllData}
            activeOpacity={0.7}
          >
            <View style={styles.actionButtonLeft}>
              <Ionicons name="trash" size={20} color="#ff6b6b" />
              <Text style={[styles.actionButtonText, styles.dangerText]}>Reset All Data</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#ff6b6b" />
          </TouchableOpacity>
        </View>

        {/* Statistics Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="stats-chart" size={22} color="#fff" />
            <Text style={styles.sectionTitle}>Statistics</Text>
          </View>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Total Tasks Created</Text>
            <Text style={styles.statValue}>{totalTasksCreated}</Text>
          </View>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Completed Tasks</Text>
            <Text style={styles.statValue}>{completedTasksCount}</Text>
          </View>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Shopping Items</Text>
            <Text style={styles.statValue}>{shoppingList.length}</Text>
          </View>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Completion Rate</Text>
            <Text style={styles.statValue}>
              {totalTasksCreated > 0 
                ? `${Math.round((completedTasksCount / totalTasksCreated) * 100)}%`
                : '0%'
              }
            </Text>
          </View>
        </View>

        {/* App Info Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="information-circle" size={22} color="#fff" />
            <Text style={styles.sectionTitle}>App Information</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Version</Text>
            <Text style={styles.infoValue}>1.0.0</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Developer</Text>
            <Text style={styles.infoValue}>ISTEC - CM</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Framework</Text>
            <Text style={styles.infoValue}>React Native + Expo</Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Made with ❤️ for Computação Móvel</Text>
          <Text style={styles.footerSubtext}>PocketList © 2025</Text>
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
  header: {
    marginBottom: 32,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#888',
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  sectionDescription: {
    fontSize: 14,
    color: '#888',
    marginBottom: 16,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  colorOption: {
    width: '30%',
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#2a2a2a',
    position: 'relative',
  },
  colorOptionActive: {
    backgroundColor: '#3a3a3a',
  },
  colorCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  colorName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#fff',
  },
  checkmark: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  actionButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  actionButtonLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  actionButtonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  actionButtonCount: {
    fontSize: 14,
    color: '#888',
    fontWeight: 'bold',
  },
  dangerButton: {
    borderWidth: 1,
    borderColor: '#ff6b6b33',
  },
  dangerText: {
    color: '#ff6b6b',
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a2a',
  },
  statLabel: {
    fontSize: 15,
    color: '#888',
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a2a',
  },
  infoLabel: {
    fontSize: 15,
    color: '#888',
  },
  infoValue: {
    fontSize: 15,
    color: '#fff',
  },
  footer: {
    alignItems: 'center',
    marginTop: 32,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#2a2a2a',
  },
  footerText: {
    fontSize: 14,
    color: '#888',
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 12,
    color: '#666',
  },
});
