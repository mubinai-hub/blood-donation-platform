import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions
} from 'react-native';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const menuItems = [
    {
      id: 1,
      title: 'রক্তদাতা হন',
      icon: '🩸',
      screen: 'Register',
      color: '#dc3545'
    },
    {
      id: 2,
      title: 'রক্তদাতা খুঁজুন',
      icon: '🔍',
      screen: 'DonorList',
      color: '#28a745'
    },
    {
      id: 3,
      title: 'রক্ত চাই',
      icon: '🆘',
      screen: 'Request',
      color: '#ffc107'
    },
    {
      id: 4,
      title: 'আইটি ক্লিনিক',
      icon: '🏥',
      screen: 'Hospitals',
      color: '#17a2b8'
    }
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>রক্তসাথী</Text>
        <Text style={styles.heroSubtitle}>
          আপনার রক্তে বাঁচুক একটি জীবন
        </Text>
      </View>

      {/* Emergency Banner */}
      <TouchableOpacity style={styles.emergencyBanner}>
        <Text style={styles.emergencyText}>জরুরী রক্ত প্রয়োজন? এখানে ক্লিক করুন</Text>
      </TouchableOpacity>

      {/* Menu Grid */}
      <View style={styles.menuGrid}>
        {menuItems.map(item => (
          <TouchableOpacity
            key={item.id}
            style={[styles.menuItem, { backgroundColor: item.color }]}
            onPress={() => navigation.navigate(item.screen)}
          >
            <Text style={styles.menuIcon}>{item.icon}</Text>
            <Text style={styles.menuTitle}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Statistics */}
      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>আমাদের অর্জন</Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>১,২৩৪</Text>
            <Text style={styles.statLabel}>রক্তদাতা</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>৫৬৭</Text>
            <Text style={styles.statLabel}>জীবন বাঁচানো</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>৮৯</Text>
            <Text style={styles.statLabel}>হাসপাতাল</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  hero: {
    backgroundColor: '#dc3545',
    padding: 30,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  heroSubtitle: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
  },
  emergencyBanner: {
    backgroundColor: '#ff6b6b',
    padding: 15,
    margin: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  emergencyText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 15,
  },
  menuItem: {
    width: (width - 40) / 2,
    height: 120,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  menuIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  menuTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  statsCard: {
    backgroundColor: 'white',
    margin: 15,
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#dc3545',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
});

export default HomeScreen;