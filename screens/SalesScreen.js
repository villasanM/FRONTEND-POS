import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const SalesScreen = () => {
  const navigation = useNavigation();
  const [startDate, setStartDate] = useState('09/02/2025');
  const [endDate, setEndDate] = useState('09/09/2025');
  const [selectedReport, setSelectedReport] = useState('Sales Report');
  const [chartType, setChartType] = useState('bar'); // 'bar' or 'line'

  // Sample sales data for the chart
  const salesData = [
    { date: 'Sep 1', sales: 4500, profit: 1800, items: 42 },
    { date: 'Sep 2', sales: 6000, profit: 2400, items: 56 },
    { date: 'Sep 3', sales: 3800, profit: 1520, items: 38 },
    { date: 'Sep 4', sales: 5200, profit: 2080, items: 48 },
    { date: 'Sep 5', sales: 3000, profit: 1200, items: 32 },
    { date: 'Sep 6', sales: 4800, profit: 1920, items: 45 },
    { date: 'Sep 7', sales: 5500, profit: 2200, items: 52 },
  ];

  const topSellingProducts = [
    { product: 'Rice (1kg)', quantity: 42, revenue: 2100.00, profit: 420.00 },
    { product: 'Milk (1L)', quantity: 38, revenue: 3240.00, profit: 589.00 },
    { product: 'Eggs (12pcs)', quantity: 25, revenue: 3000.00, profit: 500.00 },
    { product: 'Bread', quantity: 52, revenue: 2370.00, profit: 559.00 },
    { product: 'Canned Tuna', quantity: 35, revenue: 1242.50, profit: 262.50 },
  ];

  const reportTypes = ['Sales Report', 'Transactions', 'Inventory Summary'];

  // Find max values for chart scaling
  const maxSales = Math.max(...salesData.map(item => item.sales));
  const maxProfit = Math.max(...salesData.map(item => item.profit));
  const maxItems = Math.max(...salesData.map(item => item.items));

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
      
      <TouchableOpacity style={styles.sidebarItem} onPress={() => navigation.navigate('Inventory')}>
        <MaterialIcons name="inventory" size={20} color="#374151" />
        <Text style={styles.sidebarText}>Inventory</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={[styles.sidebarItem, styles.activeNavItem]}>
        <MaterialIcons name="analytics" size={20} color="#3B82F6" />
        <Text style={[styles.sidebarText, styles.activeNavText]}>Reports</Text>
      </TouchableOpacity>
    </View>
  );

  const Header = () => (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <Text style={styles.pageTitle}>Reports</Text>
        <Text style={styles.pageSubtitle}>View sales and inventory reports</Text>
      </View>
      <View style={styles.headerRight}>
        <Ionicons name="notifications-outline" size={24} color="#374151" style={{ marginRight: 16 }} />
        <Text style={styles.headerUser}>Juan Dela Cruz</Text>
        <MaterialIcons name="logout" size={24} color="#374151" />
      </View>
    </View>
  );

  const renderBarChart = () => {
    return (
      <View style={styles.chartContainer}>
        <View style={styles.chartYAxis}>
          <Text style={styles.yAxisLabel}>₱6000</Text>
          <Text style={styles.yAxisLabel}>₱4500</Text>
          <Text style={styles.yAxisLabel}>₱3000</Text>
          <Text style={styles.yAxisLabel}>₱1500</Text>
          <Text style={styles.yAxisLabel}>₱0</Text>
        </View>
        
        <View style={styles.chartBarsContainer}>
          {salesData.map((item, index) => {
            const salesHeight = (item.sales / maxSales) * 120;
            const profitHeight = (item.profit / maxProfit) * 120;
            const itemsHeight = (item.items / maxItems) * 120;
            
            return (
              <View key={index} style={styles.chartColumn}>
                <View style={styles.barGroup}>
                  <View style={[styles.bar, styles.salesBar, { height: salesHeight }]}>
                    <Text style={styles.barValue}>₱{item.sales}</Text>
                  </View>
                  <View style={[styles.bar, styles.profitBar, { height: profitHeight }]}>
                    <Text style={styles.barValue}>₱{item.profit}</Text>
                  </View>
                  <View style={[styles.bar, styles.itemsBar, { height: itemsHeight }]}>
                    <Text style={styles.barValue}>{item.items}</Text>
                  </View>
                </View>
                <Text style={styles.xAxisLabel}>{item.date}</Text>
              </View>
            );
          })}
        </View>
      </View>
    );
  };

  const renderLineChart = () => {
    return (
      <View style={styles.chartContainer}>
        <View style={styles.chartYAxis}>
          <Text style={styles.yAxisLabel}>₱6000</Text>
          <Text style={styles.yAxisLabel}>₱4500</Text>
          <Text style={styles.yAxisLabel}>₱3000</Text>
          <Text style={styles.yAxisLabel}>₱1500</Text>
          <Text style={styles.yAxisLabel}>₱0</Text>
        </View>
        
        <View style={styles.lineChartPlaceholder}>
          <Text style={styles.placeholderText}>Line Chart Visualization</Text>
          <View style={styles.lineChart}>
            {/* This would be replaced with actual line chart implementation */}
            <View style={styles.line}></View>
            <View style={styles.dataPoints}>
              {salesData.map((item, index) => (
                <View key={index} style={[styles.dataPoint, { left: `${(index / (salesData.length - 1)) * 100}%` }]} />
              ))}
            </View>
          </View>
        </View>
        
        <View style={styles.xAxisLabels}>
          {salesData.map((item, index) => (
            <Text key={index} style={styles.xAxisLabel}>{item.date}</Text>
          ))}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.mainContainer}>
      <Sidebar />
      <View style={{ flex: 1 }}>
        <Header />
        <ScrollView style={styles.container}>
          {/* Date Range Filter */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Date Range</Text>
            <View style={styles.dateRangeContainer}>
              <View style={styles.dateInputGroup}>
                <Text style={styles.dateLabel}>Start Date</Text>
                <View style={styles.dateInput}>
                  <Text style={styles.dateText}>{startDate}</Text>
                  <Ionicons name="calendar-outline" size={18} color="#6B7280" />
                </View>
              </View>
              
              <View style={styles.dateInputGroup}>
                <Text style={styles.dateLabel}>End Date</Text>
                <View style={styles.dateInput}>
                  <Text style={styles.dateText}>{endDate}</Text>
                  <Ionicons name="calendar-outline" size={18} color="#6B7280" />
                </View>
              </View>
              
              <TouchableOpacity style={styles.applyButton}>
                <Text style={styles.applyButtonText}>Apply Filter</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.summaryContainer}>
              <View style={styles.summaryCard}>
                <Text style={styles.summaryLabel}>Total Sales</Text>
                <Text style={styles.summaryValue}>₱24,680.50</Text>
              </View>
              
              <View style={styles.summaryCard}>
                <Text style={styles.summaryLabel}>Total Profit</Text>
                <Text style={styles.summaryValue}>₱8,540.25</Text>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Report Type Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Sales Report</Text>
            <View style={styles.reportTypeContainer}>
              {reportTypes.map((report) => (
                <TouchableOpacity
                  key={report}
                  style={[
                    styles.reportTypeButton,
                    selectedReport === report && styles.reportTypeButtonActive
                  ]}
                  onPress={() => setSelectedReport(report)}
                >
                  <Text style={[
                    styles.reportTypeText,
                    selectedReport === report && styles.reportTypeTextActive
                  ]}>
                    {report}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.divider} />

          {/* Sales Performance Chart */}
          <View style={styles.section}>
            <View style={styles.chartHeader}>
              <Text style={styles.sectionTitle}>Sales Performance</Text>
              <View style={styles.chartTypeSelector}>
                <TouchableOpacity 
                  style={[styles.chartTypeButton, chartType === 'bar' && styles.chartTypeButtonActive]}
                  onPress={() => setChartType('bar')}
                >
                  <Text style={[styles.chartTypeText, chartType === 'bar' && styles.chartTypeTextActive]}>
                    Bar Chart
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.chartTypeButton, chartType === 'line' && styles.chartTypeButtonActive]}
                  onPress={() => setChartType('line')}
                >
                  <Text style={[styles.chartTypeText, chartType === 'line' && styles.chartTypeTextActive]}>
                    Line Chart
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            
            <View style={styles.legendContainer}>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#3B82F6' }]} />
                <Text style={styles.legendText}>Sales</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#10B981' }]} />
                <Text style={styles.legendText}>Profit</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#F59E0B' }]} />
                <Text style={styles.legendText}>Items Sold</Text>
              </View>
            </View>
            
            {chartType === 'bar' ? renderBarChart() : renderLineChart()}
            
            <TouchableOpacity style={styles.exportButton}>
              <Ionicons name="download-outline" size={18} color="#FFFFFF" />
              <Text style={styles.exportButtonText}>Export Report</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          {/* Top Selling Products */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Top Selling Products</Text>
            <View style={styles.tableContainer}>
              <View style={styles.tableHeader}>
                <Text style={[styles.columnHeader, { flex: 2 }]}>PRODUCT</Text>
                <Text style={[styles.columnHeader, { flex: 1 }]}>QUANTITY SOLD</Text>
                <Text style={[styles.columnHeader, { flex: 1 }]}>REVENUE</Text>
                <Text style={[styles.columnHeader, { flex: 1 }]}>PROFIT</Text>
              </View>

              {topSellingProducts.map((item, index) => (
                <View key={index} style={styles.tableRow}>
                  <Text style={[styles.tableCell, { flex: 2 }]}>{item.product}</Text>
                  <Text style={[styles.tableCell, { flex: 1 }]}>{item.quantity}</Text>
                  <Text style={[styles.tableCell, { flex: 1 }]}>₱{item.revenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</Text>
                  <Text style={[styles.tableCell, { flex: 1 }]}>₱{item.profit.toLocaleString('en-US', { minimumFractionDigits: 2 })}</Text>
                </View>
              ))}
            </View>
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
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 24,
  },
  dateRangeContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 16,
    marginBottom: 20,
  },
  dateInputGroup: {
    flex: 1,
  },
  dateLabel: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 8,
    fontWeight: '500',
  },
  dateInput: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 12,
  },
  dateText: {
    fontSize: 14,
    color: '#374151',
  },
  applyButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontWeight: '500',
    fontSize: 14,
  },
  summaryContainer: {
    flexDirection: 'row',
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
  summaryLabel: {
    fontSize: 16,
    color: '#64748B',
    marginBottom: 8,
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  reportTypeContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  reportTypeButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  reportTypeButtonActive: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  reportTypeText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  reportTypeTextActive: {
    color: '#FFFFFF',
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  chartTypeSelector: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    padding: 4,
  },
  chartTypeButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  chartTypeButtonActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  chartTypeText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  chartTypeTextActive: {
    color: '#374151',
  },
  legendContainer: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 20,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 14,
    color: '#374151',
  },
  chartContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    minHeight: 300,
  },
  chartYAxis: {
    justifyContent: 'space-between',
    paddingRight: 12,
    marginRight: 12,
    borderRightWidth: 1,
    borderRightColor: '#E5E7EB',
  },
  yAxisLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  chartBarsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  chartColumn: {
    alignItems: 'center',
    flex: 1,
  },
  barGroup: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 150,
    gap: 4,
    marginBottom: 8,
  },
  bar: {
    width: 20,
    borderRadius: 4,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 4,
  },
  salesBar: {
    backgroundColor: '#3B82F6',
  },
  profitBar: {
    backgroundColor: '#10B981',
  },
  itemsBar: {
    backgroundColor: '#F59E0B',
  },
  barValue: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '500',
  },
  xAxisLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  lineChartPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 20,
  },
  lineChart: {
    width: '100%',
    height: 150,
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 20,
  },
  line: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#3B82F6',
  },
  dataPoints: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  dataPoint: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3B82F6',
    top: '50%',
    marginTop: -4,
  },
  xAxisLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 'auto',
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
  },
  tableCell: {
    fontSize: 14,
    color: '#374151',
  },
  exportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10B981',
    padding: 16,
    borderRadius: 8,
    gap: 8,
    alignSelf: 'flex-start',
  },
  exportButtonText: {
    color: '#FFFFFF',
    fontWeight: '500',
    fontSize: 14,
  },
});

export default SalesScreen;