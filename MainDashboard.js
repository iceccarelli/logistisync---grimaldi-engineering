import React, { useState, useContext, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  Image, 
  Dimensions, 
  SafeAreaView, 
  Platform,
  Modal,
  Alert
} from 'react-native';
import { AppContext } from './AppContext';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { BarChart, LineChart } from 'react-native-chart-kit';

export default function MainDashboard() {
  const { 
    user, 
    logout, 
    containers, 
    fetchContainers, 
    customerOrders, 
    fetchCustomerOrders,
    notifications,
    fetchNotifications,
    teamMembers,
    fetchTeamMembers
  } = useContext(AppContext);
  
  const navigation = useNavigation();
  
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedContainer, setSelectedContainer] = useState(null);
  const [optimizedRoute, setOptimizedRoute] = useState(null);
  const [leakStatus, setLeakStatus] = useState(null);
  
  // Fetch data on component mount
  useEffect(() => {
    fetchContainers();
    fetchCustomerOrders();
    fetchNotifications();
    fetchTeamMembers();
  }, []);
  
  // Toggle notifications panel
  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
  };
  
  // Handle container selection
  const handleContainerSelect = (container) => {
    setSelectedContainer(container);
    setOptimizedRoute(null);
    setLeakStatus(null);
  };
  
  // Handle optimize route
  const handleOptimizeRoute = () => {
    if (!selectedContainer) return;
    
    // Simulate API call
    setTimeout(() => {
      setOptimizedRoute({
        distance: '386',
        duration: '8.5',
        fuelConsumption: '120',
        co2Emissions: '310'
      });
    }, 1000);
  };
  
  // Handle check for leaks
  const handleCheckLeaks = () => {
    if (!selectedContainer) return;
    
    // Simulate API call
    setTimeout(() => {
      // 20% chance of leak for demo
      const hasLeak = Math.random() < 0.2;
      setLeakStatus({
        leakDetected: hasLeak,
        severity: hasLeak ? 'Medium' : 'None',
        location: hasLeak ? 'Valve connection' : 'N/A',
        recommendation: hasLeak ? 'Schedule maintenance within 24 hours' : 'Continue regular monitoring'
      });
    }, 1000);
  };
  
  // Get status color
  const getStatusColor = (status) => {
    switch (status) {
      case 'In Transit':
        return '#4CAF50';
      case 'Delivered':
        return '#2196F3';
      case 'Loading':
        return '#FF9800';
      case 'Maintenance':
        return '#F44336';
      default:
        return '#9E9E9E';
    }
  };
  
  // Get inventory chart data
  const getInventoryChartData = () => {
    return {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [
        {
          data: [80, 75, 70, 85, 90, 75],
          color: (opacity = 1) => `rgba(255, 102, 0, ${opacity})`,
          strokeWidth: 2
        }
      ],
      legend: ['Inventory Level (%)']
    };
  };
  
  // Get order status data
  const getOrderStatusData = () => {
    return {
      labels: ['In Transit', 'Processing', 'Delivered'],
      datasets: [
        {
          data: [
            Array.isArray(customerOrders) ? customerOrders.filter(o => o.status === 'In Transit').length : 0,
            Array.isArray(customerOrders) ? customerOrders.filter(o => o.status === 'Processing').length : 0,
            Array.isArray(customerOrders) ? customerOrders.filter(o => o.status === 'Delivered').length : 0
          ]
        }
      ]
    };
  };

  // Navigate to Team Collaboration Screen
  const navigateToTeam = () => {
    navigation.navigate('Team');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image 
            source={{ uri: user?.avatar || 'https://via.placeholder.com/40' }} 
            style={styles.userAvatar} 
          />
          <View>
            <Text style={styles.headerTitle}>Welcome, {user?.name || 'User'}</Text>
            <Text style={styles.headerSubtitle}>{user?.role || 'Role'}</Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerButton} onPress={toggleNotifications}>
            <Ionicons name="notifications" size={24} color="#fff" />
            {Array.isArray(notifications) && notifications.filter(n => !n.read).length > 0 && (
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationBadgeText}>
                  {notifications.filter(n => !n.read).length}
                </Text>
              </View>
            )}
          </TouchableOpacity>
          <TouchableOpacity style={styles.logoutButton} onPress={logout}>
            <Text style={styles.logoutButtonText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      {/* Notifications Panel */}
      {showNotifications && (
        <View style={styles.notificationsPanel}>
          <View style={styles.notificationsHeader}>
            <Text style={styles.notificationsTitle}>Notifications</Text>
            <TouchableOpacity onPress={toggleNotifications}>
              <Ionicons name="close" size={24} color="#666" />
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.notificationsList}>
            {Array.isArray(notifications) && notifications.length > 0 ? (
              notifications.map((notification, index) => (
                <View 
                  key={index} 
                  style={[
                    styles.notificationItem,
                    !notification.read && styles.unreadNotification
                  ]}
                >
                  <View style={styles.notificationIcon}>
                    <View style={[
                      styles.notificationIconBg,
                      { backgroundColor: getNotificationColor(notification.type) + '20' }
                    ]}>
                      <Ionicons 
                        name={getNotificationIcon(notification.type)} 
                        size={20} 
                        color={getNotificationColor(notification.type)} 
                      />
                    </View>
                  </View>
                  <View style={styles.notificationContent}>
                    <Text style={styles.notificationTitle}>{notification.title}</Text>
                    <Text style={styles.notificationMessage}>{notification.message}</Text>
                    <Text style={styles.notificationTime}>
                      {new Date(notification.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Text>
                  </View>
                </View>
              ))
            ) : (
              <View style={styles.emptyNotifications}>
                <Text style={styles.emptyNotificationsText}>No notifications</Text>
              </View>
            )}
          </ScrollView>
        </View>
      )}
      
      <ScrollView>
        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.quickActionButton} onPress={() => navigation.navigate('Analytics')}>
            <View style={styles.quickActionIcon}>
              <Ionicons name="analytics" size={24} color="#FF6600" />
            </View>
            <Text style={styles.quickActionText}>Analytics</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionButton} onPress={navigateToTeam}>
            <View style={styles.quickActionIcon}>
              <Ionicons name="people" size={24} color="#FF6600" />
            </View>
            <Text style={styles.quickActionText}>Team</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionButton} onPress={() => navigation.navigate('Sustainability')}>
            <View style={styles.quickActionIcon}>
              <FontAwesome5 name="leaf" size={24} color="#FF6600" />
            </View>
            <Text style={styles.quickActionText}>Sustainability</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionButton} onPress={() => navigation.navigate('Documents')}>
            <View style={styles.quickActionIcon}>
              <MaterialIcons name="file-copy" size={24} color="#FF6600" />
            </View>
            <Text style={styles.quickActionText}>Documents</Text>
          </TouchableOpacity>
        </View>
        
        {/* Team Collaboration Card - New Feature */}
        <TouchableOpacity 
          style={styles.teamCollaborationCard}
          onPress={navigateToTeam}
        >
          <View style={styles.teamCardHeader}>
            <Ionicons name="people-circle" size={28} color="#4CAF50" />
            <Text style={styles.teamCardTitle}>Team Collaboration</Text>
          </View>
          <Text style={styles.teamCardDescription}>
            Connect with your team, manage tasks, and collaborate on logistics operations in real-time.
          </Text>
          <View style={styles.teamCardStats}>
            <View style={styles.teamCardStat}>
              <Text style={styles.teamCardStatValue}>{Array.isArray(teamMembers) ? teamMembers.length : 0}</Text>
              <Text style={styles.teamCardStatLabel}>Team Members</Text>
            </View>
            <View style={styles.teamCardStat}>
              <Text style={styles.teamCardStatValue}>12</Text>
              <Text style={styles.teamCardStatLabel}>Active Tasks</Text>
            </View>
            <View style={styles.teamCardStat}>
              <Text style={styles.teamCardStatValue}>5</Text>
              <Text style={styles.teamCardStatLabel}>Unread Messages</Text>
            </View>
          </View>
          <View style={styles.teamCardButton}>
            <Text style={styles.teamCardButtonText}>Open Team Dashboard</Text>
            <Ionicons name="arrow-forward" size={16} color="#4CAF50" />
          </View>
        </TouchableOpacity>
        
        {/* Orders Overview */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Orders Overview</Text>
            <TouchableOpacity style={styles.sectionAction}>
              <Text style={styles.sectionActionText}>View All</Text>
              <Ionicons name="chevron-forward" size={16} color="#FF6600" />
            </TouchableOpacity>
          </View>
          <View style={styles.chartContainer}>
            <BarChart
              data={getOrderStatusData()}
              width={Dimensions.get('window').width - 40}
              height={200}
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
                barPercentage: 0.7,
              }}
              style={styles.chart}
            />
          </View>
          <View style={styles.ordersList}>
           {Array.isArray(customerOrders) && customerOrders.slice(0, 2).map((order, index) => (
              <View key={index} style={styles.orderItem}>
                <View style={styles.orderHeader}>
                  <Text style={styles.orderNumber}>Order #{order.id}</Text>
                  <View style={[
                    styles.orderStatusBadge,
                    { backgroundColor: getStatusColor(order.status) + '20' }
                  ]}>
                    <Text style={[
                      styles.orderStatusText,
                      { color: getStatusColor(order.status) }
                    ]}>{order.status}</Text>
                  </View>
                </View>
                <View style={styles.orderDetails}>
                  <Text style={styles.orderCustomer}>{order.customer && order.customer.name ? order.customer.name : 'Unknown Customer'}</Text>
                  <Text style={styles.orderDate}>
                    {order.date ? new Date(order.date).toLocaleDateString() : 'No date'}
                  </Text>
                </View>
                <View style={styles.orderContainers}>
                  <Text style={styles.orderContainersLabel}>Containers:</Text>
                  <View style={styles.orderContainersList}>
                    {Array.isArray(order?.containers) && order.containers.length > 0 ? (
                      order.containers.map((containerId, idx) => (
                        <TouchableOpacity 
                          key={idx}
                          style={styles.orderContainerBadge}
                          onPress={() => {
                            const container = containers.find(c => c.id === containerId);
                            if (container) {
                              handleContainerSelect(container);
                            }
                          }}
                        >
                          <Text style={styles.orderContainerBadgeText}>{containerId}</Text>
                        </TouchableOpacity>
                      ))
                    ) : (
                      <Text style={styles.noAssignmentsText}>No containers linked</Text>
                    )}

                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Container Tracking */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Container Tracking</Text>
            <TouchableOpacity style={styles.sectionAction}>
              <Text style={styles.sectionActionText}>View All</Text>
              <Ionicons name="chevron-forward" size={16} color="#FF6600" />
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {Array.isArray(containers) && containers.map((container, index) => (
              <TouchableOpacity 
                key={index} 
                style={[
                  styles.containerCard,
                  selectedContainer?.id === container.id && styles.selectedContainerCard
                ]}
                onPress={() => handleContainerSelect(container)}
              >
                <View style={styles.containerCardHeader}>
                  <Text style={styles.containerCardId}>{container.id}</Text>
                  <View style={[
                    styles.containerStatusBadge,
                    { backgroundColor: getStatusColor(container.status) + '20' }
                  ]}>
                    <Text style={[
                      styles.containerStatusText,
                      { color: getStatusColor(container.status) }
                    ]}>{container.status}</Text>
                  </View>
                </View>
                <View style={styles.containerCardContent}>
                  <View style={styles.containerCardDetail}>
                    <MaterialIcons name="inventory" size={16} color="#666" />
                    <Text style={styles.containerCardDetailText}>
                      {container.contents || container.contentType || 'Unknown contents'}
                    </Text>
                  </View>
                  <View style={styles.containerCardDetail}>
                    <MaterialIcons name="location-on" size={16} color="#666" />
                    <Text style={styles.containerCardDetailText}>
                      {container.currentLocation || 'Location unknown'}
                    </Text>
                  </View>
                  <View style={styles.containerCardDetail}>
                    <MaterialIcons name="flag" size={16} color="#666" />
                    <Text style={styles.containerCardDetailText}>
                      {container.destination || 'No destination'}
                    </Text>
                  </View>
                </View>
                <View style={styles.containerCardFooter}>
                  <View style={styles.containerCardMetric}>
                    <Text style={styles.containerCardMetricLabel}>Temp</Text>
                    <Text style={styles.containerCardMetricValue}>
                      {container.temperature || 0}°C
                    </Text>
                  </View>
                  <View style={styles.containerCardMetric}>
                    <Text style={styles.containerCardMetricLabel}>Humidity</Text>
                    <Text style={styles.containerCardMetricValue}>
                      {container.humidity || 0}%
                    </Text>
                  </View>
                  <View style={styles.containerCardMetric}>
                    <Text style={styles.containerCardMetricLabel}>Pressure</Text>
                    <Text style={styles.containerCardMetricValue}>
                      {container.pressure || 0} kPa
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Selected Container Details */}
        {selectedContainer && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                Container {selectedContainer.id} Details
              </Text>
              <TouchableOpacity 
                style={styles.sectionAction}
                onPress={() => setSelectedContainer(null)}
              >
                <Text style={styles.sectionActionText}>Close</Text>
                <Ionicons name="close" size={16} color="#FF6600" />
              </TouchableOpacity>
            </View>
            
            <View style={styles.containerDetailsTabs}>
              <TouchableOpacity style={[styles.containerDetailsTab, styles.activeContainerDetailsTab]}>
                <Text style={[styles.containerDetailsTabText, styles.activeContainerDetailsTabText]}>
                  Inventory
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.containerDetailsTab}>
                <Text style={styles.containerDetailsTabText}>
                  Transport Logs
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.containerDetailsTab}>
                <Text style={styles.containerDetailsTabText}>
                  Maintenance
                </Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.containerDetailsContent}>
              <View style={styles.chartContainer}>
                <Text style={styles.chartTitle}>Inventory Level Over Time</Text>
                <LineChart
                  data={getInventoryChartData()}
                  width={Dimensions.get('window').width - 40}
                  height={200}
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
                      stroke: '#FF6600'
                    }
                  }}
                  bezier
                  style={styles.chart}
                />
              </View>
              
              <View style={styles.containerActions}>
                <TouchableOpacity 
                  style={styles.containerActionButton}
                  onPress={handleOptimizeRoute}
                >
                  <MaterialIcons name="route" size={20} color="#fff" />
                  <Text style={styles.containerActionButtonText}>
                    Optimize Route
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.containerActionButton}
                  onPress={handleCheckLeaks}
                >
                  <MaterialIcons name="warning" size={20} color="#fff" />
                  <Text style={styles.containerActionButtonText}>
                    Check for Leaks
                  </Text>
                </TouchableOpacity>
              </View>
              
              {optimizedRoute && (
                <View style={styles.optimizedRouteContainer}>
                  <Text style={styles.optimizedRouteTitle}>Optimized Route</Text>
                  <View style={styles.optimizedRouteDetails}>
                    <View style={styles.optimizedRouteDetail}>
                      <Text style={styles.optimizedRouteLabel}>Distance:</Text>
                      <Text style={styles.optimizedRouteValue}>
                        {optimizedRoute.distance} km
                      </Text>
                    </View>
                    <View style={styles.optimizedRouteDetail}>
                      <Text style={styles.optimizedRouteLabel}>Duration:</Text>
                      <Text style={styles.optimizedRouteValue}>
                        {optimizedRoute.duration} hours
                      </Text>
                    </View>
                    <View style={styles.optimizedRouteDetail}>
                      <Text style={styles.optimizedRouteLabel}>Fuel Consumption:</Text>
                      <Text style={styles.optimizedRouteValue}>
                        {optimizedRoute.fuelConsumption} L
                      </Text>
                    </View>
                    <View style={styles.optimizedRouteDetail}>
                      <Text style={styles.optimizedRouteLabel}>CO2 Emissions:</Text>
                      <Text style={styles.optimizedRouteValue}>
                        {optimizedRoute.co2Emissions} kg
                      </Text>
                    </View>
                  </View>
                </View>
              )}
              
              {leakStatus && (
                <View style={[
                  styles.leakStatusContainer,
                  { backgroundColor: leakStatus.leakDetected ? '#FFEBEE' : '#E8F5E9' }
                ]}>
                  <View style={styles.leakStatusHeader}>
                    <MaterialIcons 
                      name={leakStatus.leakDetected ? "warning" : "check-circle"} 
                      size={24} 
                      color={leakStatus.leakDetected ? "#F44336" : "#4CAF50"} 
                    />
                    <Text style={[
                      styles.leakStatusTitle,
                      { color: leakStatus.leakDetected ? "#F44336" : "#4CAF50" }
                    ]}>
                      {leakStatus.leakDetected ? "Leak Detected" : "No Leaks Detected"}
                    </Text>
                  </View>
                  {leakStatus.leakDetected && (
                    <View style={styles.leakDetails}>
                      <Text style={styles.leakDetailText}>
                        Location: {leakStatus.location}
                      </Text>
                      <Text style={styles.leakDetailText}>
                        Severity: {leakStatus.severity}
                      </Text>
                      <Text style={styles.leakDetailText}>
                        Recommendation: {leakStatus.recommendation}
                      </Text>
                    </View>
                  )}
                </View>
              )}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// Get notification icon
const getNotificationIcon = (type) => {
  switch (type) {
    case 'alert':
      return 'warning';
    case 'info':
      return 'information-circle';
    case 'warning':
      return 'alert-circle';
    default:
      return 'notifications';
  }
};

// Get notification color
const getNotificationColor = (type) => {
  switch (type) {
    case 'alert':
      return '#F44336';
    case 'info':
      return '#2196F3';
    case 'warning':
      return '#FF9800';
    default:
      return '#9E9E9E';
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f7',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FF6600',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 2,
    borderColor: '#fff',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerButton: {
    marginLeft: 15,
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#F44336',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#fff',
  },
  notificationBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  logoutButton: {
    marginLeft: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  notificationsPanel: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 90 : 70,
    right: 0,
    width: '100%',
    backgroundColor: '#fff',
    zIndex: 1000,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
    overflow: 'hidden',
  },
  notificationsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  notificationsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  notificationsList: {
    maxHeight: 300,
  },
  notificationItem: {
    flexDirection: 'row',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  unreadNotification: {
    backgroundColor: 'rgba(255, 102, 0, 0.05)',
  },
  notificationIcon: {
    marginRight: 15,
  },
  notificationIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  notificationMessage: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  notificationTime: {
    fontSize: 12,
    color: '#999',
  },
  emptyNotifications: {
    padding: 20,
    alignItems: 'center',
  },
  emptyNotificationsText: {
    fontSize: 16,
    color: '#999',
    fontStyle: 'italic',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    backgroundColor: '#fff',
    marginBottom: 15,
    borderRadius: 10,
    marginHorizontal: 15,
    marginTop: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  quickActionButton: {
    alignItems: 'center',
  },
  quickActionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 102, 0, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  quickActionText: {
    fontSize: 12,
    color: '#333',
  },
  // Team Collaboration Card Styles
  teamCollaborationCard: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 10,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  teamCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  teamCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
  },
  teamCardDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    lineHeight: 20,
  },
  teamCardStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 10,
  },
  teamCardStat: {
    alignItems: 'center',
    flex: 1,
  },
  teamCardStatValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  teamCardStatLabel: {
    fontSize: 12,
    color: '#666',
  },
  teamCardButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    borderRadius: 8,
    padding: 12,
  },
  teamCardButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#4CAF50',
    marginRight: 5,
  },
  section: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 10,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  sectionAction: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionActionText: {
    fontSize: 14,
    color: '#FF6600',
    marginRight: 5,
  },
  chartContainer: {
    alignItems: 'center',
  },
  chart: {
    borderRadius: 16,
  },
  chartTitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  ordersList: {
    marginTop: 15,
  },
  orderItem: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  orderNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  orderStatusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  orderStatusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  orderDetails: {
    marginBottom: 10,
  },
  orderCustomer: {
    fontSize: 14,
    color: '#333',
    marginBottom: 5,
  },
  orderDate: {
    fontSize: 12,
    color: '#666',
  },
  orderContainers: {
    
  },
  orderContainersLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 5,
  },
  orderContainersList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  orderContainerBadge: {
    backgroundColor: 'rgba(255, 102, 0, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 5,
    marginBottom: 5,
  },
  orderContainerBadgeText: {
    fontSize: 12,
    color: '#FF6600',
  },
  noAssignmentsText: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
  containerCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#eee',
    width: 250,
  },
  selectedContainerCard: {
    borderColor: '#FF6600',
    backgroundColor: 'rgba(255, 102, 0, 0.05)',
  },
  containerCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  containerCardId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  containerStatusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  containerStatusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  containerCardContent: {
    marginBottom: 10,
  },
  containerCardDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  containerCardDetailText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 5,
  },
  containerCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  containerCardMetric: {
    alignItems: 'center',
  },
  containerCardMetricLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 2,
  },
  containerCardMetricValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  containerDetailsTabs: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  containerDetailsTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#eee',
  },
  activeContainerDetailsTab: {
    borderBottomColor: '#FF6600',
  },
  containerDetailsTabText: {
    fontSize: 14,
    color: '#666',
  },
  activeContainerDetailsTabText: {
    color: '#FF6600',
    fontWeight: '500',
  },
  containerDetailsContent: {
    
  },
  containerActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 15,
  },
  containerActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF6600',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 15,
    flex: 0.48,
  },
  containerActionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 5,
  },
  optimizedRouteContainer: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
  },
  optimizedRouteTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  optimizedRouteDetails: {
    
  },
  optimizedRouteDetail: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  optimizedRouteLabel: {
    fontSize: 14,
    color: '#666',
  },
  optimizedRouteValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  leakStatusContainer: {
    borderRadius: 8,
    padding: 15,
  },
  leakStatusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  leakStatusTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  leakDetails: {
    
  },
  leakDetailText: {
    fontSize: 14,
    marginBottom: 5,
  },
});
