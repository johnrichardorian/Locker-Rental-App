import React from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function App() {
  const handleCardPress = (name) => {
    Alert.alert(`${name} Clicked`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>Locker Rental</Text>
          <Text style={styles.headerSubtitle}>Easy rentals • Quick access</Text>
        </View>
        
       <View style={styles.menuContainer}>
          <View style={styles.dashboardRow}>
            <View style={styles.balanceCard}>
              <View style={styles.balanceLeft}>
                <MaterialCommunityIcons name="cash" size={28} color="#fff" style={styles.iconMarginRight} />
                <View>
                  <Text style={styles.dashboardLabel}>Balance</Text>
                  <Text style={styles.dashboardNumber}>₱ 1,500</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.topUpButton} onPress={() => handleCardPress('Top Up')}>
                <Text style={styles.topUpText}>Top Up</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.dashboardRow}>
            <TouchableOpacity style={styles.statusCardAvailable} onPress={() => handleCardPress('Available')}>
              <View style={[styles.menuIconWrapper, styles.availableIcon]}>
                <MaterialCommunityIcons name="locker" size={28} color="#fff" />
              </View>
              <Text style={styles.dashboardNumber}>32</Text>
              <Text style={styles.dashboardLabel}>Available</Text>
              <Text style={styles.statusDescription}>Free lockers</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.statusCardOccupied} onPress={() => handleCardPress('Occupied')}>
              <View style={[styles.menuIconWrapper, styles.occupiedIcon]}>
                <MaterialCommunityIcons name="locker-multiple" size={28} color="#fff" />
              </View>
              <Text style={styles.dashboardNumber}>18</Text>
              <Text style={styles.dashboardLabel}>Occupied</Text>
              <Text style={styles.statusDescription}>Rented lockers</Text>
            </TouchableOpacity>
          </View>

        {/* Menu Options */}
          <TouchableOpacity style={styles.menuCard} onPress={() => handleCardPress('Tickets')}>
            <View style={[styles.menuIconWrapper, styles.ticketsIcon]}>
              <MaterialCommunityIcons name="ticket-confirmation" size={28} color="#fff" />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>Tickets</Text>
              <Text style={styles.menuSubtitle}>Your active locker tickets</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuCard} onPress={() => handleCardPress('Rent a Locker')}>
            <View style={[styles.menuIconWrapper, styles.rentLockerIcon]}>
              <MaterialCommunityIcons name="calendar-clock" size={28} color="#fff" />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>Rent a Locker</Text>
              <Text style={styles.menuSubtitle}>Start a new rental</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuCard} onPress={() => handleCardPress('Locker Pricing')}>
            <View style={[styles.menuIconWrapper, styles.lockerPricingIcon]}>
              <MaterialCommunityIcons name="currency-usd" size={28} color="#fff" />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>Locker Pricing</Text>
              <Text style={styles.menuSubtitle}>Check rental fees</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuCard} onPress={() => handleCardPress('Locker Location')}>
            <View style={[styles.menuIconWrapper, styles.lockerLocationIcon]}>
              <MaterialCommunityIcons name="map-marker" size={28} color="#fff" />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>Locker Location</Text>
              <Text style={styles.menuSubtitle}>Find nearest lockers</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuCard} onPress={() => handleCardPress('Rental History')}>
            <View style={[styles.menuIconWrapper, styles.rentalHistoryIcon]}>
              <MaterialCommunityIcons name="history" size={28} color="#fff" />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>Rental History</Text>
              <Text style={styles.menuSubtitle}>See your transactions</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuCard} onPress={() => handleCardPress('Profile')}>
            <View style={[styles.menuIconWrapper, styles.profileIcon]}>
              <MaterialCommunityIcons name="account" size={28} color="#fff" />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>Profile</Text>
              <Text style={styles.menuSubtitle}>Manage your account</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuCard} onPress={() => handleCardPress('Settings')}>
            <View style={[styles.menuIconWrapper, styles.settingsIcon]}>
              <MaterialCommunityIcons name="cog" size={28} color="#fff" />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>Settings</Text>
              <Text style={styles.menuSubtitle}>App preferences</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  headerContainer: {
    marginBottom: 24,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#CBD5E1',
    marginTop: 4,
  },
  dashboardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  balanceCard: {
    flex: 1,
    backgroundColor: '#1E293B',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  balanceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconMarginRight: {
    marginRight: 12,
  },
  topUpButton: {
    backgroundColor: '#FF9800',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  topUpText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  statusCardAvailable: {
    flex: 1,
    backgroundColor: '#1E293B',
    paddingVertical: 20,
    paddingHorizontal: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginRight: 6,
  },
  statusCardOccupied: {
    flex: 1,
    backgroundColor: '#1E293B',
    paddingVertical: 20,
    paddingHorizontal: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginLeft: 6,
  },
  dashboardNumber: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 8,
  },
  dashboardLabel: {
    fontSize: 16,
    color: '#CBD5E1',
    marginTop: 4,
  },
  statusDescription: {
    fontSize: 12,
    color: '#CBD5E1',
    marginTop: 2,
    textAlign: 'center',
  },
  menuContainer: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  menuCard: {
    backgroundColor: '#1E293B',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 24,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  menuIconWrapper: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuTextContainer: {
    flex: 1,
    marginLeft: 16,
  },
  availableIcon: { backgroundColor: '#4CAF50' },
  occupiedIcon: { backgroundColor: '#F44336' },
  ticketsIcon: { backgroundColor: '#2196F3' },
  rentLockerIcon: { backgroundColor: '#9C27B0' },
  lockerPricingIcon: { backgroundColor: '#00BCD4' },
  lockerLocationIcon: { backgroundColor: '#4CAF50' },
  rentalHistoryIcon: { backgroundColor: '#607D8B' },
  profileIcon: { backgroundColor: '#FF5722' },
  settingsIcon: { backgroundColor: '#795548' },
  menuTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  menuSubtitle: {
    fontSize: 14,
    color: '#CBD5E1',
    marginTop: 4,
  },
});
