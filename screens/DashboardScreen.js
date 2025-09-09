import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const DashboardScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.wrapper}>
      {/* Sidebar */}
      <View style={styles.sidebar}>
        <View style={styles.sidebarHeader}>
          <Text style={styles.sidebarHeaderText}>SmartTindahan</Text>
        </View>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="speedometer-outline" size={20} color="#111827" />
          <Text style={styles.navText}>Dashboard</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('POS')}>
          <Ionicons name="cash-outline" size={20} color="#111827" />
          <Text style={styles.navText}>POS</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Inventory')}>
          <MaterialCommunityIcons name="inventory" size={20} color="#111827" />
          <Text style={styles.navText}>Inventory</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Sales')}>
          <MaterialCommunityIcons name="chart-line" size={20} color="#111827" />
          <Text style={styles.navText}>Sales</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="alert-circle-outline" size={20} color="#DC2626" />
          <Text style={[styles.navText, { color: '#DC2626' }]}>Alerts</Text>
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View style={styles.main}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.pageTitle}>Dashboard</Text>
            <Text style={styles.pageSubtitle}>Overview of your stores performance and inventory status</Text>
          </View>
          <View style={styles.userSection}>
            <Ionicons name="notifications-outline" size={24} color="#111827" />
            <Text style={styles.headerText}>Shane T.</Text>
            <Ionicons name="log-out-outline" size={24} color="#111827" />
          </View>
        </View>

        <ScrollView style={styles.content}>
          <Text style={styles.sectionTitle}>Sales Overview</Text>
          
          <View style={styles.metricsContainer}>
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Today's Sales</Text>
              <Text style={styles.metricValue}>P4,320.00</Text>
              <Text style={styles.metricChange}>+12% from yesterday</Text>
            </View>
            
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Items Sold</Text>
              <Text style={styles.metricValue}>48</Text>
              <Text style={styles.metricChange}>+8% from yesterday</Text>
            </View>
            
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Low Stock Items</Text>
              <Text style={styles.metricValue}>5</Text>
              <Text style={styles.metricChange}>+2 items need attention</Text>
            </View>
            
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Expiring Soon</Text>
              <Text style={styles.metricValue}>3</Text>
              <Text style={styles.metricChange}>+1 items need attention</Text>
            </View>
          </View>

          <View style={styles.divider}></View>

          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          
          <View style={styles.transactionsContainer}>
            <View style={styles.transactionItem}>
              <View style={styles.transactionInfo}>
                <Text style={styles.transactionTitle}>Sale Completed</Text>
                <Text style={styles.transactionDetails}>4 items • 10 mins ago</Text>
              </View>
              <Text style={styles.transactionAmount}>P320.00</Text>
            </View>
            
            <View style={styles.transactionItem}>
              <View style={styles.transactionInfo}>
                <Text style={styles.transactionTitle}>Sale Completed</Text>
                <Text style={styles.transactionDetails}>2 items • 25 mins ago</Text>
              </View>
              <Text style={styles.transactionAmount}>P150.50</Text>
            </View>
            
            <View style={styles.transactionItem}>
              <View style={styles.transactionInfo}>
                <Text style={styles.transactionTitle}>Sale Completed</Text>
                <Text style={styles.transactionDetails}>5 items • 1 hour ago</Text>
              </View>
              <Text style={styles.transactionAmount}>P450.75</Text>
            </View>
            
            <View style={styles.transactionItem}>
              <View style={styles.transactionInfo}>
                <Text style={styles.transactionTitle}>Sale Completed</Text>
                <Text style={styles.transactionDetails}>3 items • 2 hours ago</Text>
              </View>
              <Text style={styles.transactionAmount}>P225.25</Text>
            </View>
            
            <TouchableOpacity style={styles.viewAllButton}>
              <Text style={styles.viewAllText}>View all transactions</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    minHeight: '100vh',
  },
  sidebar: {
    width: 250,
    backgroundColor: '#FFFFFF',
    justifyContent: 'flex-start',
    borderRightWidth: 1,
    borderRightColor: '#E2E8F0',
  },
  sidebarHeader: {
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  sidebarHeaderText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
    paddingLeft: 20,
    gap: 12,
    paddingVertical: 10,
  },
  navText: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '500',
  },
  main: {
    flex: 1,
    minHeight: '100vh',
  },
  header: {
    height: 100,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  headerLeft: {
    flex: 1,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 4,
  },
  pageSubtitle: {
    fontSize: 16,
    color: '#64748B',
  },
  userSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  headerText: {
    fontWeight: '600',
    color: '#111827',
    fontSize: 16,
  },
  content: {
    flex: 1,
    padding: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 20,
  },
  metricsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  metricCard: {
    width: width > 1200 ? '22%' : '48%',
    minWidth: 200,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  metricLabel: {
    fontSize: 16,
    color: '#64748B',
    marginBottom: 12,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 8,
  },
  metricChange: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 30,
  },
  transactionsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  transactionInfo: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E293B',
    marginBottom: 6,
  },
  transactionDetails: {
    fontSize: 14,
    color: '#64748B',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  viewAllButton: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  viewAllText: {
    color: '#3B82F6',
    fontWeight: '500',
    fontSize: 16,
  },
});

export default DashboardScreen;