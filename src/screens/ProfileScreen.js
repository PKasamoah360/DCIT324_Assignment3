import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={34} color="#FFFFFF" />
        </View>
        <Text style={styles.name}>ShopEase User</Text>
        <Text style={styles.subtitle}>Your profile</Text>

        <View style={styles.card}>
          <View style={styles.row}>
            <Ionicons name="person-outline" size={21} color="#171717" />
            <Text style={styles.rowText}>Account information</Text>
          </View>
          <View style={styles.row}>
            <Ionicons name="notifications-outline" size={21} color="#171717" />
            <Text style={styles.rowText}>Notifications</Text>
          </View>
          <View style={styles.row}>
            <Ionicons name="help-circle-outline" size={21} color="#171717" />
            <Text style={styles.rowText}>Help & support</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F7F5'
  },
  content: {
    padding: 24,
    alignItems: 'center'
  },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: '#171717',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40
  },
  name: {
    marginTop: 15,
    fontSize: 23,
    fontWeight: '800',
    color: '#171717'
  },
  subtitle: {
    marginTop: 5,
    color: '#777'
  },
  card: {
    alignSelf: 'stretch',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 5,
    marginTop: 30
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    height: 58,
    gap: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEA'
  },
  rowText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#171717'
  }
});