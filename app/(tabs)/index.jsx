import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      <Text style={[styles.title, isDark && styles.textDark]}>
        Welcome to PocketList
      </Text>
      <Text style={[styles.description, isDark && styles.textDark]}>
        Your personal assistant for tasks and shopping
      </Text>
      <View style={styles.infoContainer}>
        <Text style={[styles.infoText, isDark && styles.textDark]}>
          📝 Use the "To Do" tab to manage your tasks
        </Text>
        <Text style={[styles.infoText, isDark && styles.textDark]}>
          🛒 Use the "Shopping" tab to organize your shopping list
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  containerDark: {
    backgroundColor: '#1a1a1a',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  description: {
    fontSize: 18,
    marginBottom: 40,
    textAlign: 'center',
    color: '#666',
  },
  infoContainer: {
    marginTop: 20,
    gap: 15,
  },
  infoText: {
    fontSize: 16,
    color: '#444',
  },
  textDark: {
    color: '#fff',
  },
});
