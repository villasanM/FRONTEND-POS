import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const InventoryScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const navigation = useNavigation();

  const products = [
    {
      id: '001',
      name: 'Rice (1kg)',
      category: 'Grains',
      price: 50.00,
      stock: 25,
      supplier: 'ABC Trading Inc.',
      contact: '0917-555-1234',
      expiry: 'Dec 30, 2023',
      barcode: '8901234567890',
      status: 'low'
    },
    {
      id: '002',
      name: 'Milk (1L)',
      category: 'Dairy',
      price: 85.50,
      stock: 15,
      supplier: 'National Food Corp.',
      contact: 'order@nationalfood.com',
      expiry: 'Sep 15, 2023',
      barcode: '8901234567891',
      status: 'low'
    },
    {
      id: '003',
      name: 'Eggs (12pcs)',
      category: 'Dairy',
      price: 120.00,
      stock: 10,
      supplier: 'Metro Wholesale Suppliers',
      contact: '0918-444-5678',
      expiry: 'Sep 20, 2023',
      barcode: '8901234567892',
      status: 'low'
    },
    {
      id: '004',
      name: 'Bread',
      category: 'Bakery',
      price: 45.75,
      stock: 8,
      supplier: 'Pacific Distribution Co.',
      contact: '0929-333-9876',
      expiry: 'Sep 10, 2023',
      barcode: '8901234567893',
      status: 'low'
    },
    {
      id: '005',
      name: 'Canned Tuna',
      category: 'Canned Goods',
      price: 55.50,
      stock: 30,
      supplier: 'Global Goods Supply',
      contact: 'supply@globalgoods.com',
      expiry: 'Jun 15, 2024',
      barcode: '8901234567894',
      status: 'ok'
    }
  ];

  const categories = ['All Categories', 'Grains', 'Dairy', 'Bakery', 'Canned Goods', 'Beverages'];

  const Sidebar = () => (
    <View style={styles.sidebar}>
      <View style={styles.sidebarHeader}>
        <Text style={styles.sidebarHeaderText}>SmartTindahan</Text>
      </View>

      <TouchableOpacity style={styles.sidebarItem} onPress={() => navigation.navigate('Dashboard')}>
        <Ionicons name="speedometer-outline" size={20} color="#374151" />
        <Text style={styles.sidebarText}>Dashboard</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.sidebarItem} onPress={() => navigation.navigate('POS')}>
        <Ionicons name="cash-outline" size={20} color="#374151" />
        <Text style={styles.sidebarText}>POS</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={[styles.sidebarItem, styles.activeNavItem]}>
        <MaterialIcons name="inventory" size={20} color="#3B82F6" />
        <Text style={[styles.sidebarText, styles.activeNavText]}>Inventory</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.sidebarItem} onPress={() => navigation.navigate('Sales')}>
        <FontAwesome5 name="chart-line" size={18} color="#374151" />
        <Text style={styles.sidebarText}>Sales</Text>
      </TouchableOpacity>
    </View>
  );

  const Header = () => (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <Text style={styles.pageTitle}>Inventory Management</Text>
        <Text style={styles.pageSubtitle}>Manage your products, track stock levels, and monitor expiry dates</Text>
      </View>
      <View style={styles.headerRight}>
        <Ionicons name="notifications-outline" size={24} color="#374151" style={{ marginRight: 16 }} />
        <Text style={styles.headerUser}>John Dela Cruz</Text>
        <Ionicons name="log-out-outline" size={24} color="#374151" />
      </View>
    </View>
  );

  return (
    <View style={styles.mainContainer}>
      <Sidebar />
      <View style={{ flex: 1 }}>
        <Header />
        <ScrollView style={styles.container}>
          {/* Summary Cards */}
          <View style={styles.summaryContainer}>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Total Products</Text>
              <Text style={styles.summaryValue}>5</Text>
              <View style={styles.summaryFooter}>
                <Text style={styles.summaryFooterText}>Low Stock Items</Text>
                <Text style={styles.summaryAlert}>0 items need to be restocked</Text>
              </View>
            </View>
            
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Expiring Soon</Text>
              <Text style={styles.summaryValue}>0</Text>
              <Text style={styles.summaryFooterText}>items expiring within 7 days</Text>
            </View>
            
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Inventory Value</Text>
              <Text style={styles.summaryValue}>P4170.00</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionContainer}>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="add-circle-outline" size={20} color="#3B82F6" />
              <Text style={styles.actionButtonText}>Add New Item</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="business-outline" size={20} color="#3B82F6" />
              <Text style={styles.actionButtonText}>Manage Suppliers</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="barcode-outline" size={20} color="#3B82F6" />
              <Text style={styles.actionButtonText}>Scan Barcode</Text>
            </TouchableOpacity>
          </View>

          {/* Search and Filter */}
          <View style={styles.searchContainer}>
            <View style={styles.searchInputContainer}>
              <Ionicons name="search-outline" size={20} color="#6B7280" style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search inventory or suppliers"
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
            
            <View style={styles.categoryFilter}>
              <Text style={styles.filterLabel}>Category:</Text>
              <View style={styles.categoryDropdown}>
                <Text style={styles.categoryText}>{selectedCategory}</Text>
                <Ionicons name="chevron-down-outline" size={16} color="#374151" />
              </View>
            </View>
          </View>

          {/* Products Table */}
          <View style={styles.tableContainer}>
            <View style={styles.tableHeader}>
              <Text style={[styles.columnHeader, { flex: 2 }]}>PRODUCT</Text>
              <Text style={[styles.columnHeader, { flex: 1 }]}>CATEGORY</Text>
              <Text style={[styles.columnHeader, { flex: 1 }]}>PRICE</Text>
              <Text style={[styles.columnHeader, { flex: 1 }]}>STOCK</Text>
              <Text style={[styles.columnHeader, { flex: 1.5 }]}>SUPPLIER</Text>
              <Text style={[styles.columnHeader, { flex: 1 }]}>EXPIRY DATE</Text>
              <Text style={[styles.columnHeader, { flex: 1 }]}>BARCODE</Text>
              <Text style={[styles.columnHeader, { flex: 1 }]}>ACTION</Text>
            </View>

            {products.map((product, index) => (
              <View key={index} style={styles.tableRow}>
                <View style={[styles.tableCell, { flex: 2 }]}>
                  <Text style={styles.productName}>{product.name}</Text>
                  <Text style={styles.productId}>ID: {product.id}</Text>
                </View>
                
                <Text style={[styles.tableCell, { flex: 1 }]}>{product.category}</Text>
                
                <Text style={[styles.tableCell, { flex: 1 }]}>₱{product.price.toFixed(2)}</Text>
                
                <View style={[styles.tableCell, { flex: 1 }]}>
                  <Text style={styles.stockText}>{product.stock}</Text>
                  {product.status === 'low' && (
                    <Text style={styles.lowStockIndicator}>Low stock</Text>
                  )}
                </View>
                
                <View style={[styles.tableCell, { flex: 1.5 }]}>
                  <Text style={styles.supplierName}>{product.supplier}</Text>
                  <Text style={styles.supplierContact}>{product.contact}</Text>
                </View>
                
                <Text style={[styles.tableCell, { flex: 1 }]}>{product.expiry}</Text>
                
                <Text style={[styles.tableCell, { flex: 1 }]}>{product.barcode}</Text>
                
                <View style={[styles.tableCell, { flex: 1 }]}>
                  <TouchableOpacity style={styles.resupplyButton}>
                    <Ionicons name="refresh-outline" size={16} color="#FFFFFF" />
                    <Text style={styles.resupplyButtonText}>Resupply</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    minHeight: '100vh',
  },
  sidebar: {
    width: 250,
    backgroundColor: '#FFFFFF',
    borderRightWidth: 1,
    borderRightColor: '#E5E7EB',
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
  sidebarItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    gap: 12,
  },
  activeNavItem: {
    backgroundColor: '#EFF6FF',
    borderRightWidth: 3,
    borderRightColor: '#3B82F6',
  },
  sidebarText: {
    fontSize: 16,
    color: '#374151',
  },
  activeNavText: {
    color: '#3B82F6',
    fontWeight: '600',
  },
  header: {
    height: 100,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 30,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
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
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  headerUser: {
    fontSize: 16,
    color: '#1F2937',
  },
  container: {
    padding: 30,
  },
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 16,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  summaryTitle: {
    fontSize: 16,
    color: '#64748B',
    marginBottom: 8,
  },
  summaryValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 12,
  },
  summaryFooter: {
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 12,
  },
  summaryFooterText: {
    fontSize: 14,
    color: '#64748B',
  },
  summaryAlert: {
    fontSize: 14,
    color: '#DC2626',
    fontWeight: '500',
    marginTop: 4,
  },
  actionContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 12,
    gap: 8,
  },
  actionButtonText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  searchContainer: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
  },
  categoryFilter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  filterLabel: {
    fontSize: 14,
    color: '#374151',
  },
  categoryDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 6,
    padding: 10,
    gap: 8,
  },
  categoryText: {
    fontSize: 14,
    color: '#374151',
  },
  tableContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  columnHeader: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'left',
  },
  tableRow: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    alignItems: 'center',
  },
  tableCell: {
    fontSize: 14,
    color: '#374151',
  },
  productName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1E293B',
    marginBottom: 4,
  },
  productId: {
    fontSize: 12,
    color: '#6B7280',
  },
  stockText: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
  },
  lowStockIndicator: {
    fontSize: 12,
    color: '#DC2626',
    fontWeight: '500',
  },
  supplierName: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
  },
  supplierContact: {
    fontSize: 12,
    color: '#6B7280',
  },
  resupplyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3B82F6',
    borderRadius: 6,
    padding: 8,
    gap: 4,
    alignSelf: 'flex-start',
  },
  resupplyButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
  },
});

export default InventoryScreen;