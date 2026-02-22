import React, { useContext, useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  SafeAreaView,
  Dimensions,
  ActivityIndicator
} from 'react-native';
import { AppContext } from './AppContext';
import { LineChart, BarChart, PieChart } from 'react-native-chart-kit';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

export default function AnalyticsScreen({ navigation }) {
  const { 
    user, 
    predictiveAnalytics,
    fetchPredictiveAnalytics,
    financialMetrics,
    fetchFinancialMetrics,
    containers,
    fetchContainers,
    loading 
  } = useContext(AppContext);
  
  const [refreshing, setRefreshing] = useState(false);
  const [selectedContainer, setSelectedContainer] = useState(null);
  const [activeTab, setActiveTab] = useState('predictive');

  // Fetch data on component mount
  useEffect(() => {
    fetchContainers();
    fetchFinancialMetrics();
  }, []);

  // Fetch predictive analytics when a container is selected
  useEffect(() => {
    if (selectedContainer) {
      fetchPredictiveAnalytics(selectedContainer.id);
    }
  }, [selectedContainer]);

  // Handle refresh
  const onRefresh = () => {
    setRefreshing(true);
    fetchContainers();
    fetchFinancialMetrics();
    if (selectedContainer) {
      fetchPredictiveAnalytics(selectedContainer.id);
    }
    setRefreshing(false);
  };

  // Handle container selection
  const handleContainerSelect = (container) => {
    setSelectedContainer(container);
  };

  // Prepare financial data for charts
  const getRevenueData = () => {
    if (!financialMetrics) return null;
    
    return {
      labels: ["Q1", "Q2", "Q3", "Q4"],
      datasets: [
        {
          data: [
            financialMetrics.revenue.current / 4,
            financialMetrics.forecast.nextQuarter.revenue / 4,
            financialMetrics.forecast.nextQuarter.revenue / 4 * 1.05,
            financialMetrics.forecast.endOfYear.revenue / 4
          ],
          color: (opacity = 1) => `rgba(255, 102, 0, ${opacity})`,
          strokeWidth: 2
        }
      ],
      legend: ["Revenue (Quarterly)"]
    };
  };

  const getOperationalCostsData = () => {
    if (!financialMetrics) return null;
    
    return {
      labels: financialMetrics.operationalCosts.map(item => item.category),
      datasets: [
        {
          data: financialMetrics.operationalCosts.map(item => item.amount / 10000),
          color: (opacity = 1) => `rgba(0, 102, 204, ${opacity})`,
        }
      ]
    };
  };

  const getRevenueByServiceData = () => {
    if (!financialMetrics) return null;
    
    return financialMetrics.revenueByService.map(item => ({
      name: item.service,
      revenue: item.amount,
      color: item.service === 'Crude Oil Transport' ? '#FF6600' : 
             item.service === 'Natural Gas Transport' ? '#0066CC' : 
             item.service === 'Diesel Transport' ? '#33CC33' : '#9933CC',
      legendFontColor: '#7F7F7F',
      legendFontSize: 12
    }));
  };

  // Render predictive analytics content
  const renderPredictiveContent = () => {
    if (!selectedContainer) {
      return (
        <View style={styles.selectContainerPrompt}>
          <Ionicons name="analytics-outline" size={60} color="#ccc" />
          <Text style={styles.selectContainerText}>Select a container to view predictive analytics</Text>
        </View>
      );
    }

    if (!predictiveAnalytics) {
      return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FF6600" />
          <Text style={styles.loadingText}>Loading predictive analytics...</Text>
        </View>
      );
    }

    return (
      <>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Maintenance Prediction</Text>
          <View style={styles.predictionCard}>
            <View style={styles.predictionHeader}>
              <View style={styles.predictionIconContainer}>
                <Ionicons name="construct" size={24} color="#FF6600" />
              </View>
              <View>
                <Text style={styles.predictionTitle}>Next Maintenance</Text>
                <Text style={styles.predictionValue}>{predictiveAnalytics.maintenancePrediction.nextMaintenanceDate}</Text>
              </View>
              <View style={[styles.predictionBadge, { backgroundColor: predictiveAnalytics.maintenancePrediction.failureProbability < 0.05 ? '#4CAF50' : '#FF9800' }]}>
                <Text style={styles.predictionBadgeText}>{(predictiveAnalytics.maintenancePrediction.failureProbability * 100).toFixed(1)}% Risk</Text>
              </View>
            </View>
            
            <Text style={styles.componentTitle}>Critical Components</Text>
            {predictiveAnalytics.maintenancePrediction.criticalComponents.map((component, index) => (
              <View key={index} style={styles.componentItem}>
                <View style={styles.componentHeader}>
                  <Text style={styles.componentName}>{component.name}</Text>
                  <View style={[styles.componentStatus, { backgroundColor: component.condition === 'Good' ? '#4CAF50' : component.condition === 'Fair' ? '#FF9800' : '#F44336' }]}>
                    <Text style={styles.componentStatusText}>{component.condition}</Text>
                  </View>
                </View>
                <Text style={styles.componentDetail}>Replacement: {component.replacementDate}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Demand Forecast</Text>
          <View style={styles.forecastCard}>
            <View style={styles.forecastItem}>
              <Text style={styles.forecastLabel}>Next Month</Text>
              <Text style={styles.forecastValue}>{predictiveAnalytics.demandForecast.nextMonth.demand}</Text>
              <Text style={styles.forecastConfidence}>{(predictiveAnalytics.demandForecast.nextMonth.confidence * 100).toFixed(0)}% confidence</Text>
            </View>
            <View style={styles.forecastDivider} />
            <View style={styles.forecastItem}>
              <Text style={styles.forecastLabel}>Next Quarter</Text>
              <Text style={styles.forecastValue}>{predictiveAnalytics.demandForecast.nextQuarter.demand}</Text>
              <Text style={styles.forecastConfidence}>{(predictiveAnalytics.demandForecast.nextQuarter.confidence * 100).toFixed(0)}% confidence</Text>
            </View>
          </View>
          <View style={styles.peakDemandContainer}>
            <Ionicons name="calendar" size={20} color="#FF6600" />
            <Text style={styles.peakDemandText}>Peak Demand Expected: {predictiveAnalytics.demandForecast.peakDemandDate}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Route Optimization Trends</Text>
          <View style={styles.trendsContainer}>
            <View style={styles.trendItem}>
              <View style={styles.trendIconContainer}>
                <Ionicons name="speedometer" size={24} color="#4CAF50" />
              </View>
              <View style={styles.trendContent}>
                <Text style={styles.trendLabel}>Fuel Efficiency</Text>
                <Text style={styles.trendValue}>{predictiveAnalytics.routeOptimization.fuelEfficiencyTrend}</Text>
              </View>
            </View>
            <View style={styles.trendItem}>
              <View style={styles.trendIconContainer}>
                <FontAwesome5 name="leaf" size={20} color="#4CAF50" />
              </View>
              <View style={styles.trendContent}>
                <Text style={styles.trendLabel}>Carbon Emissions</Text>
                <Text style={styles.trendValue}>{predictiveAnalytics.routeOptimization.carbonEmissionTrend}</Text>
              </View>
            </View>
            <View style={styles.trendItem}>
              <View style={styles.trendIconContainer}>
                <MaterialIcons name="route" size={24} color="#FF6600" />
              </View>
              <View style={styles.trendContent}>
                <Text style={styles.trendLabel}>Route Efficiency</Text>
                <Text style={styles.trendValue}>{predictiveAnalytics.routeOptimization.routeEfficiencyScore}/100</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Risk Assessment</Text>
          <View style={styles.riskContainer}>
            <View style={[styles.riskItem, { backgroundColor: getRiskColor(predictiveAnalytics.riskAssessment.overallRisk) }]}>
              <Text style={styles.riskLabel}>Overall</Text>
              <Text style={styles.riskValue}>{predictiveAnalytics.riskAssessment.overallRisk}</Text>
            </View>
            <View style={[styles.riskItem, { backgroundColor: getRiskColor(predictiveAnalytics.riskAssessment.securityRisk) }]}>
              <Text style={styles.riskLabel}>Security</Text>
              <Text style={styles.riskValue}>{predictiveAnalytics.riskAssessment.securityRisk}</Text>
            </View>
            <View style={[styles.riskItem, { backgroundColor: getRiskColor(predictiveAnalytics.riskAssessment.weatherRisk) }]}>
              <Text style={styles.riskLabel}>Weather</Text>
              <Text style={styles.riskValue}>{predictiveAnalytics.riskAssessment.weatherRisk}</Text>
            </View>
            <View style={[styles.riskItem, { backgroundColor: getRiskColor(predictiveAnalytics.riskAssessment.supplyChainRisk) }]}>
              <Text style={styles.riskLabel}>Supply Chain</Text>
              <Text style={styles.riskValue}>{predictiveAnalytics.riskAssessment.supplyChainRisk}</Text>
            </View>
          </View>
        </View>
      </>
    );
  };

  // Render financial analytics content
  const renderFinancialContent = () => {
    if (!financialMetrics) {
      return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FF6600" />
          <Text style={styles.loadingText}>Loading financial metrics...</Text>
        </View>
      );
    }

    return (
      <>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Financial Overview</Text>
          <View style={styles.metricsContainer}>
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Revenue</Text>
              <Text style={styles.metricValue}>${(financialMetrics.revenue.current / 1000000).toFixed(2)}M</Text>
              <View style={[styles.changeBadge, { backgroundColor: financialMetrics.revenue.change > 0 ? '#4CAF50' : '#F44336' }]}>
                <Text style={styles.changeBadgeText}>{financialMetrics.revenue.change > 0 ? '+' : ''}{financialMetrics.revenue.change}%</Text>
              </View>
            </View>
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Expenses</Text>
              <Text style={styles.metricValue}>${(financialMetrics.expenses.current / 1000000).toFixed(2)}M</Text>
              <View style={[styles.changeBadge, { backgroundColor: financialMetrics.expenses.change < 0 ? '#4CAF50' : '#F44336' }]}>
                <Text style={styles.changeBadgeText}>{financialMetrics.expenses.change > 0 ? '+' : ''}{financialMetrics.expenses.change}%</Text>
              </View>
            </View>
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Profit</Text>
              <Text style={styles.metricValue}>${(financialMetrics.profit.current / 1000000).toFixed(2)}M</Text>
              <View style={[styles.changeBadge, { backgroundColor: financialMetrics.profit.change > 0 ? '#4CAF50' : '#F44336' }]}>
                <Text style={styles.changeBadgeText}>{financialMetrics.profit.change > 0 ? '+' : ''}{financialMetrics.profit.change}%</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Revenue Forecast</Text>
          <View style={styles.chartContainer}>
            {getRevenueData() && (
              <LineChart
                data={getRevenueData()}
                width={Dimensions.get('window').width - 40}
                height={220}
                chartConfig={{
                  backgroundColor: '#ffffff',
                  backgroundGradientFrom: '#ffffff',
                  backgroundGradientTo: '#ffffff',
                  decimalPlaces: 0,
                  color: (opacity = 1) => `rgba(255, 102, 0, ${opacity})`,
                  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                  style: {
                    borderRadius: 16
                  },
                  propsForDots: {
                    r: '6',
                    strokeWidth: '2',
                    stroke: '#ffa726'
                  }
                }}
                bezier
                style={styles.chart}
              />
            )}
          </View>
          <View style={styles.forecastSummary}>
            <View style={styles.forecastSummaryItem}>
              <Text style={styles.forecastSummaryLabel}>Next Quarter</Text>
              <Text style={styles.forecastSummaryValue}>${(financialMetrics.forecast.nextQuarter.revenue / 1000000).toFixed(2)}M</Text>
            </View>
            <View style={styles.forecastSummaryItem}>
              <Text style={styles.forecastSummaryLabel}>End of Year</Text>
              <Text style={styles.forecastSummaryValue}>${(financialMetrics.forecast.endOfYear.revenue / 1000000).toFixed(2)}M</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Operational Costs</Text>
          <View style={styles.chartContainer}>
            {getOperationalCostsData() && (
              <BarChart
                data={getOperationalCostsData()}
                width={Dimensions.get('window').width - 40}
                height={220}
                yAxisLabel="$"
                yAxisSuffix="k"
                chartConfig={{
                  backgroundColor: '#ffffff',
                  backgroundGradientFrom: '#ffffff',
                  backgroundGradientTo: '#ffffff',
                  decimalPlaces: 0,
                  color: (opacity = 1) => `rgba(0, 102, 204, ${opacity})`,
                  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                  style: {
                    borderRadius: 16
                  },
                  barPercentage: 0.7,
                }}
                style={styles.chart}
              />
            )}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Revenue by Service</Text>
          <View style={styles.chartContainer}>
            {getRevenueByServiceData() && (
              <PieChart
                data={getRevenueByServiceData()}
                width={Dimensions.get('window').width - 40}
                height={220}
                chartConfig={{
                  backgroundColor: '#ffffff',
                  backgroundGradientFrom: '#ffffff',
                  backgroundGradientTo: '#ffffff',
                  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                }}
                accessor="revenue"
                backgroundColor="transparent"
                paddingLeft="15"
                absolute
              />
            )}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Performance Indicators</Text>
          <View style={styles.kpiContainer}>
            <View style={styles.kpiItem}>
              <Text style={styles.kpiLabel}>Cost Per Mile</Text>
              <Text style={styles.kpiValue}>${financialMetrics.keyMetrics.costPerMile.toFixed(2)}</Text>
            </View>
            <View style={styles.kpiItem}>
              <Text style={styles.kpiLabel}>Revenue Per Container</Text>
              <Text style={styles.kpiValue}>${(financialMetrics.keyMetrics.revenuePerContainer / 1000).toFixed(1)}K</Text>
            </View>
            <View style={styles.kpiItem}>
              <Text style={styles.kpiLabel}>Avg Contract Value</Text>
              <Text style={styles.kpiValue}>${(financialMetrics.keyMetrics.averageContractValue / 1000).toFixed(1)}K</Text>
            </View>
            <View style={styles.kpiItem}>
              <Text style={styles.kpiLabel}>Customer Retention</Text>
              <Text style={styles.kpiValue}>{financialMetrics.keyMetrics.customerRetentionRate}%</Text>
            </View>
          </View>
        </View>
      </>
    );
  };

  // Helper function to get risk color
  const getRiskColor = (risk) => {
    switch (risk) {
      case 'Low':
        return 'rgba(76, 175, 80, 0.2)';
      case 'Medium':
        return 'rgba(255, 152, 0, 0.2)';
      case 'High':
        return 'rgba(244, 67, 54, 0.2)';
      default:
        return 'rgba(158, 158, 158, 0.2)';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Advanced Analytics</Text>
          <Text style={styles.headerSubtitle}>Data-driven insights</Text>
        </View>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'predictive' && styles.activeTabButton]}
          onPress={() => setActiveTab('predictive')}
        >
          <Text style={[styles.tabButtonText, activeTab === 'predictive' && styles.activeTabButtonText]}>Predictive</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'financial' && styles.activeTabButton]}
          onPress={() => setActiveTab('financial')}
        >
          <Text style={[styles.tabButtonText, activeTab === 'financial' && styles.activeTabButtonText]}>Financial</Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'predictive' && (
        <View style={styles.containerSelector}>
          <Text style={styles.selectorLabel}>Select Container:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {containers.map((container) => (
              <TouchableOpacity
                key={container.id}
                style={[
                  styles.containerSelectorItem,
                  selectedContainer?.id === container.id && styles.selectedContainerSelectorItem
                ]}
                onPress={() => handleContainerSelect(container)}
              >
                <Text style={[
                  styles.containerSelectorText,
                  selectedContainer?.id === container.id && styles.selectedContainerSelectorText
                ]}>
                  {container.id}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        style={styles.scrollContainer}
      >
        {activeTab === 'predictive' ? renderPredictiveContent() : renderFinancialContent()}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f7',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 15,
    backgroundColor: '#FF6600',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.8,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  tabButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 10,
    borderRadius: 20,
  },
  activeTabButton: {
    backgroundColor: 'rgba(255, 102, 0, 0.1)',
  },
  tabButtonText: {
    fontSize: 14,
    color: '#666',
  },
  activeTabButtonText: {
    color: '#FF6600',
    fontWeight: '600',
  },
  containerSelector: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  selectorLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
    color: '#666',
  },
  containerSelectorItem: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 10,
  },
  selectedContainerSelectorItem: {
    backgroundColor: '#FF6600',
  },
  containerSelectorText: {
    fontSize: 14,
    color: '#666',
  },
  selectedContainerSelectorText: {
    color: '#fff',
    fontWeight: '600',
  },
  scrollContainer: {
    flex: 1,
  },
  section: {
    marginHorizontal: 20,
    marginVertical: 10,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  selectContainerPrompt: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    backgroundColor: '#fff',
    borderRadius: 12,
    margin: 20,
  },
  selectContainerText: {
    marginTop: 20,
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  predictionCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 15,
  },
  predictionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  predictionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 102, 0, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  predictionTitle: {
    fontSize: 14,
    color: '#666',
  },
  predictionValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  predictionBadge: {
    marginLeft: 'auto',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  predictionBadgeText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '600',
  },
  componentTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  componentItem: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#eee',
  },
  componentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  componentName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  componentStatus: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  componentStatusText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '500',
  },
  componentDetail: {
    fontSize: 12,
    color: '#666',
  },
  forecastCard: {
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
  },
  forecastItem: {
    flex: 1,
    alignItems: 'center',
  },
  forecastDivider: {
    width: 1,
    backgroundColor: '#ddd',
    marginHorizontal: 15,
  },
  forecastLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  forecastValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  forecastConfidence: {
    fontSize: 12,
    color: '#666',
  },
  peakDemandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 102, 0, 0.1)',
    borderRadius: 8,
    padding: 10,
  },
  peakDemandText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#333',
  },
  trendsContainer: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 15,
  },
  trendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  trendIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  trendContent: {
    flex: 1,
  },
  trendLabel: {
    fontSize: 14,
    color: '#666',
  },
  trendValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  riskContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  riskItem: {
    width: '48%',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
  },
  riskLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  riskValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  metricsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricCard: {
    width: '31%',
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  changeBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  changeBadgeText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '600',
  },
  chartContainer: {
    alignItems: 'center',
    marginVertical: 10,
  },
  chart: {
    borderRadius: 16,
    marginVertical: 8,
  },
  forecastSummary: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 15,
    marginTop: 10,
  },
  forecastSummaryItem: {
    alignItems: 'center',
  },
  forecastSummaryLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  forecastSummaryValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  kpiContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  kpiItem: {
    width: '48%',
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
  },
  kpiLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  kpiValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
});
