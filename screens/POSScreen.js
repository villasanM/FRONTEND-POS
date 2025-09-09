import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const POSScreen = () => {
  const [barcode, setBarcode] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([
    { id: 2, name: 'Milk (1L)', price: 85.50, quantity: 1 }
  ]);
  const [amountReceived, setAmountReceived] = useState('');
  const navigation = useNavigation();

  // Sample products
  const products = [
    { id: 1, name: 'Rice (1kg)', price: 50.00, stock: 25 },
    { id: 2, name: 'Milk (1L)', price: 85.50, stock: 15 },
    { id: 3, name: 'Eggs (12pcs)', price: 120.00, stock: 10 },
    { id: 4, name: 'Bread', price: 45.75, stock: 8 },
  ];

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart(cart.map(item =>
      item.id === productId 
        ? { ...item, quantity: newQuantity } 
        : item
    ));
  };

  const calculateSubtotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const calculateVAT = () => {
    return calculateSubtotal() * 0.12;
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateVAT();
  };

  const calculateChange = () => {
    const received = parseFloat(amountReceived) || 0;
    return received - calculateTotal();
  };

  const Sidebar = () => (
    <View style={styles.sidebar}>
      <View style={styles.sidebarHeader}>
        <Text style={styles.sidebarHeaderText}>SmartTindahan</Text>
      </View>

      <TouchableOpacity style={styles.sidebarItem} onPress={() => navigation.navigate('Dashboard')}>
        <Ionicons name="grid-outline" size={20} color="#374151" />
        <Text style={styles.sidebarText}>Dashboard</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.sidebarItem, styles.activeNavItem]} onPress={() => navigation.navigate('POS')}>
        <Ionicons name="cash-outline" size={20} color="#3B82F6" />
        <Text style={[styles.sidebarText, styles.activeNavText]}>POS</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.sidebarItem} onPress={() => navigation.navigate('Inventory')}>
        <Ionicons name="cube-outline" size={20} color="#374151" />
        <Text style={styles.sidebarText}>Inventory</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.sidebarItem} onPress={() => navigation.navigate('Sales')}>
        <Ionicons name="bar-chart-outline" size={20} color="#374151" />
        <Text style={styles.sidebarText}>Sales</Text>
      </TouchableOpacity>
    </View>
  );

  const Header = () => (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <Text style={styles.pageTitle}>POS Checkout</Text>
        <Text style={styles.pageSubtitle}>Scan barcode or search products to add to cart</Text>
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
          {/* Barcode Input Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Scan barcode or enter product code</Text>
            <Text style={styles.sectionDescription}>
              Scan product barcode or enter product code manually and press Enter
            </Text>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                placeholder="Scan or Enter Barcode"
                value={barcode}
                onChangeText={setBarcode}
              />
              <TouchableOpacity style={styles.scanButton}>
                <Ionicons name="barcode-outline" size={20} color="#FFFFFF" />
                <Text style={styles.scanButtonText}>Scan</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Quick Add Products Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Add Products</Text>
            <Text style={styles.sectionDescription}>Search products by name or code</Text>
            
            <View style={styles.productsGrid}>
              {products.map(product => (
                <View key={product.id} style={styles.productCard}>
                  <Text style={styles.productName}>{product.name}</Text>
                  <Text style={styles.productStock}>Stock: {product.stock}</Text>
                  <View style={styles.productFooter}>
                    <Text style={styles.productPrice}>P{product.price.toFixed(2)}</Text>
                    <TouchableOpacity 
                      style={styles.addButton}
                      onPress={() => addToCart(product)}
                    >
                      <Text style={styles.addButtonText}>+ Add</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.divider} />

          {/* Shopping Cart Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Shopping Cart</Text>
            
            {cart.length === 0 ? (
              <View style={styles.cartEmpty}>
                <Ionicons name="cart-outline" size={48} color="#9CA3AF" />
                <Text style={styles.cartText}>Cart is empty</Text>
                <Text style={styles.cartSubText}>Add products to continue</Text>
              </View>
            ) : (
              <View style={styles.cartContainer}>
                {cart.map(item => (
                  <View key={item.id} style={styles.cartItem}>
                    <View style={styles.cartItemInfo}>
                      <Text style={styles.cartItemName}>{item.name}</Text>
                      <Text style={styles.cartItemPrice}>P{item.price.toFixed(2)} each</Text>
                    </View>
                    <View style={styles.quantityControls}>
                      <TouchableOpacity 
                        style={styles.quantityButton}
                        onPress={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Text style={styles.quantityButtonText}>-</Text>
                      </TouchableOpacity>
                      <Text style={styles.quantityText}>{item.quantity}</Text>
                      <TouchableOpacity 
                        style={styles.quantityButton}
                        onPress={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Text style={styles.quantityButtonText}>+</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
                
                <View style={styles.cartSummary}>
                  <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Subtotal</Text>
                    <Text style={styles.summaryValue}>P{calculateSubtotal().toFixed(2)}</Text>
                  </View>
                  <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>VAT (12%)</Text>
                    <Text style={styles.summaryValue}>P{calculateVAT().toFixed(2)}</Text>
                  </View>
                  <View style={[styles.summaryRow, styles.totalRow]}>
                    <Text style={[styles.summaryLabel, styles.totalLabel]}>Total</Text>
                    <Text style={[styles.summaryValue, styles.totalValue]}>P{calculateTotal().toFixed(2)}</Text>
                  </View>
                  
                  <View style={styles.paymentSection}>
                    <Text style={styles.paymentLabel}>Amount Received (P)</Text>
                    <TextInput
                      style={styles.paymentInput}
                      value={amountReceived}
                      onChangeText={setAmountReceived}
                      keyboardType="numeric"
                      placeholder="0.00"
                    />
                    
                    <View style={styles.summaryRow}>
                      <Text style={styles.summaryLabel}>Change:</Text>
                      <Text style={styles.summaryValue}>P{calculateChange().toFixed(2)}</Text>
                    </View>
                    
                    <TouchableOpacity style={styles.completePaymentButton}>
                      <Text style={styles.completePaymentText}>Complete Payment</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )}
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
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 16,
    color: '#64748B',
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 24,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 12,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 16,
    backgroundColor: '#FFFFFF',
    fontSize: 16,
  },
  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#3B82F6',
    borderRadius: 8,
    paddingHorizontal: 20,
    gap: 8,
  },
  scanButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginTop: 16,
  },
  productCard: {
    width: width > 1200 ? '23%' : '48%',
    minWidth: 200,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  productName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E293B',
    marginBottom: 8,
  },
  productStock: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 16,
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productPrice: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  addButton: {
    backgroundColor: '#10B981',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: '500',
    fontSize: 14,
  },
  cartContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  cartItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  cartItemInfo: {
    flex: 1,
  },
  cartItemName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E293B',
    marginBottom: 4,
  },
  cartItemPrice: {
    fontSize: 14,
    color: '#64748B',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  quantityText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E293B',
    minWidth: 20,
    textAlign: 'center',
  },
  cartSummary: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  totalRow: {
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  summaryLabel: {
    fontSize: 16,
    color: '#374151',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E293B',
  },
  totalLabel: {
    fontWeight: '600',
    fontSize: 18,
  },
  totalValue: {
    fontWeight: '700',
    fontSize: 18,
    color: '#1E293B',
  },
  paymentSection: {
    marginTop: 24,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  paymentLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E293B',
    marginBottom: 8,
  },
  paymentInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#FFFFFF',
    fontSize: 16,
    marginBottom: 16,
  },
  completePaymentButton: {
    backgroundColor: '#10B981',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  completePaymentText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  cartEmpty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
  },
  cartText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6B7280',
    marginTop: 16,
  },
  cartSubText: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 8,
  },
});

export default POSScreen;