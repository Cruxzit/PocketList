import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      <View style={styles.headerContainer}>
        <View style={[styles.iconCircle, isDark && styles.iconCircleDark]}>
          <Ionicons name="briefcase" size={50} color="#0a7ea4" />
        </View>
        <Text style={[styles.title, isDark && styles.textDark]}>
          Welcome to PocketList
        </Text>
        <Text style={[styles.description, isDark && styles.textDark]}>
          Your personal assistant for tasks and shopping
        </Text>
      </View>

      <View style={styles.cardsContainer}>
        <View style={[styles.featureCard, styles.todoCard, isDark && styles.featureCardDark]}>
          <View style={styles.cardIconContainer}>
            <Ionicons name="checkmark-circle" size={40} color="#0a7ea4" />
          </View>
          <Text style={[styles.cardTitle, isDark && styles.textDark]}>To Do List</Text>
          <Text style={[styles.cardDescription, isDark && styles.cardDescriptionDark]}>
            Organize and track all your daily tasks efficiently
          </Text>
        </View>

        <View style={[styles.featureCard, styles.shoppingCard, isDark && styles.featureCardDark]}>
          <View style={styles.cardIconContainer}>
            <Ionicons name="cart" size={40} color="#27ae60" />
          </View>
          <Text style={[styles.cardTitle, isDark && styles.textDark]}>Shopping List</Text>
          <Text style={[styles.cardDescription, isDark && styles.cardDescriptionDark]}>
            Never forget what you need to buy at the store
          </Text>
        </View>
      </View>

      <Text style={[styles.footerText, isDark && styles.footerTextDark]}>
        Tap the tabs below to get started 👇
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  containerDark: {
    backgroundColor: '#121212',
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#e3f2fd',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#0a7ea4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  iconCircleDark: {
    backgroundColor: '#1e3a5f',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#2c3e50',
    textAlign: 'center',
  },
  description: {
    fontSize: 18,
    textAlign: 'center',
    color: '#7f8c8d',
    paddingHorizontal: 20,
  },
  cardsContainer: {
    width: '100%',
    gap: 20,
    marginBottom: 30,
  },
  featureCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  featureCardDark: {
    backgroundColor: '#1e1e1e',
    borderColor: '#333',
  },
  todoCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#0a7ea4',
  },
  shoppingCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#27ae60',
  },
  cardIconContainer: {
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 15,
    color: '#7f8c8d',
    textAlign: 'center',
  },
  cardDescriptionDark: {
    color: '#aaa',
  },
  footerText: {
    fontSize: 16,
    color: '#95a5a6',
    marginTop: 10,
  },
  footerTextDark: {
    color: '#666',
  },
  textDark: {
    color: '#fff',
  },
});
