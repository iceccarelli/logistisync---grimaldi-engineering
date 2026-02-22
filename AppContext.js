import React, { createContext, useState, useEffect } from 'react';

// Create the AppContext
export const AppContext = createContext();

// AppContext Provider Component
export const AppContextProvider = ({ children }) => {
  // User state
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Container data
  const [containers, setContainers] = useState([]);
  const [inventoryData, setInventoryData] = useState([]);
  const [transportLogs, setTransportLogs] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [weatherData, setWeatherData] = useState(null);
  const [customerOrders, setCustomerOrders] = useState([]);

  const [predictiveAnalytics, setPredictiveAnalytics] = useState(null);

const fetchPredictiveAnalytics = async (containerId) => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 600));

    // Mock predictive analytics data
    const data = {
      maintenancePrediction: {
        nextMaintenanceDate: '2025-04-10',
        failureProbability: 0.032,
        criticalComponents: [
          {
            name: 'Valve Assembly',
            condition: 'Fair',
            replacementDate: '2025-05-15'
          },
          {
            name: 'Temperature Sensor',
            condition: 'Good',
            replacementDate: '2025-06-01'
          },
          {
            name: 'Pressure Regulator',
            condition: 'Poor',
            replacementDate: '2025-04-20'
          }
        ]
      },
      demandForecast: {
        nextMonth: {
          demand: 1850000,
          confidence: 0.93
        },
        nextQuarter: {
          demand: 5700000,
          confidence: 0.89
        },
        peakDemandDate: '2025-05-28'
      },
      routeOptimization: {
        fuelEfficiencyTrend: '+3.4%',
        carbonEmissionTrend: '-4.2%',
        routeEfficiencyScore: 91
      },
      riskAssessment: {
        overallRisk: 'Low',
        securityRisk: 'Medium',
        weatherRisk: 'Low',
        supplyChainRisk: 'Low'
      }
    };

    setPredictiveAnalytics(data);
  } catch (err) {
    console.error('Error fetching predictive analytics:', err);
  }
};

  
  // Analytics data
  const [salesData, setSalesData] = useState(null);

  const [financialMetrics, setFinancialMetrics] = useState(null);

const fetchFinancialMetrics = async () => {
  try {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 600));

    // Mock data (replace this with your real logic or API call)
    const data = {
      revenue: { current: 8200000, change: 4.5 },
      expenses: { current: 5100000, change: -2.1 },
      profit: { current: 3100000, change: 9.3 },
      forecast: {
        nextQuarter: { revenue: 8600000 },
        endOfYear: { revenue: 34000000 }
      },
      operationalCosts: [
        { category: 'Transport', amount: 1900000 },
        { category: 'Maintenance', amount: 1200000 },
        { category: 'Wages', amount: 1000000 },
        { category: 'Fuel', amount: 1000000 },
      ],
      revenueByService: [
        { service: 'Crude Oil Transport', amount: 3800000 },
        { service: 'Natural Gas Transport', amount: 2700000 },
        { service: 'Diesel Transport', amount: 1200000 },
        { service: 'Consulting', amount: 500000 },
      ],
      keyMetrics: {
        costPerMile: 2.87,
        revenuePerContainer: 18700,
        averageContractValue: 56000,
        customerRetentionRate: 91.5
      }
    };

    setFinancialMetrics(data);
  } catch (err) {
    console.error('Error fetching financial metrics:', err);
  }
};

  const [performanceMetrics, setPerformanceMetrics] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [anomalyDetections, setAnomalyDetections] = useState([]);
  
  // Team collaboration data
  const [teamMembers, setTeamMembers] = useState([]);
  const [chatMessages, setChatMessages] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [messages, setMessages] = useState([]);
  const [meetings, setMeetings] = useState([]);


  const fetchChatMessages = async (userId) => {
    // fetch and setChatMessages
  };

  const sendChatMessage = async (message) => {
    // send message
  };
  
  // Sustainability data
  const [carbonFootprint, setCarbonFootprint] = useState(null);
  const [complianceReports, setComplianceReports] = useState([]);
  
  // Document management data
  const [documentLibrary, setDocumentLibrary] = useState([]);

  // Authentication functions
  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Demo login
      if (email === 'demo@example.com' && password === 'password') {
        const userData = {
          id: '1',
          name: 'Demo User',
          email: 'demo@example.com',
          role: 'Operations Manager',
          company: 'PetroTech Industries',
          avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
          lastLogin: new Date().toISOString(),
          permissions: ['view_all', 'edit_inventory', 'manage_users', 'approve_orders']
        };
        
        setUser(userData);
        setIsAuthenticated(true);
        setError(null);
      } else {
        setError('Invalid email or password');
      }
    } catch (err) {
      setError('An error occurred during login. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  // Data fetching functions
  const fetchContainers = async () => {
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Mock data
      const containersData = [
        {
          id: 'C001',
          rfid: 'RF7829A',
          status: 'In Transit',
          lastInspection: '2025-03-28',
          temperature: 24.5,
          pressure: 32.1,
          batteryLevel: 87,
          gpsLocation: { lat: 29.7604, lng: -95.3698 }
        },
        {
          id: 'C002',
          rfid: 'RF6391B',
          status: 'Delivered',
          lastInspection: '2025-03-25',
          temperature: 23.8,
          pressure: 30.5,
          batteryLevel: 92,
          gpsLocation: { lat: 32.7767, lng: -96.7970 }
        },
        {
          id: 'C003',
          rfid: 'RF4502C',
          status: 'Loading',
          lastInspection: '2025-03-30',
          temperature: 25.2,
          pressure: 31.8,
          batteryLevel: 78,
          gpsLocation: { lat: 30.2672, lng: -97.7431 }
        },
        {
          id: 'C004',
          rfid: 'RF9173D',
          status: 'Maintenance',
          lastInspection: '2025-03-20',
          temperature: 22.9,
          pressure: 29.7,
          batteryLevel: 65,
          gpsLocation: { lat: 29.9511, lng: -90.0715 }
        }
      ];
      
      setContainers(containersData);
    } catch (err) {
      console.error('Error fetching containers:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchInventoryLevels = async (containerId) => {
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Mock data
      const inventoryLevelsData = [
        { timestamp: '2025-04-02T08:00:00', level: 85 },
        { timestamp: '2025-04-02T09:00:00', level: 83 },
        { timestamp: '2025-04-02T10:00:00', level: 80 },
        { timestamp: '2025-04-02T11:00:00', level: 78 },
        { timestamp: '2025-04-02T12:00:00', level: 75 },
        { timestamp: '2025-04-02T13:00:00', level: 72 },
        { timestamp: '2025-04-02T14:00:00', level: 70 }
      ];
      
      setInventoryData(inventoryLevelsData);
    } catch (err) {
      console.error('Error fetching inventory levels:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchTransportLogs = async (containerId) => {
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Mock data
      const transportLogsData = [
        {
          id: 'TL001',
          timestamp: '2025-04-01T14:30:00',
          route: 'Houston to Dallas',
          driverName: 'John Smith',
          averageSpeed: '65 mph',
          fuelConsumed: '45 gallons',
          status: 'Completed'
        },
        {
          id: 'TL002',
          timestamp: '2025-03-29T09:15:00',
          route: 'Dallas to Austin',
          driverName: 'Maria Rodriguez',
          averageSpeed: '60 mph',
          fuelConsumed: '30 gallons',
          status: 'Completed'
        },
        {
          id: 'TL003',
          timestamp: '2025-04-02T08:00:00',
          route: 'Austin to San Antonio',
          driverName: 'Robert Johnson',
          averageSpeed: '62 mph',
          fuelConsumed: '25 gallons',
          status: 'In Progress'
        }
      ];
      
      setTransportLogs(transportLogsData);
    } catch (err) {
      console.error('Error fetching transport logs:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchNotifications = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Mock data
      const notificationsData = [
        {
          id: 'N001',
          type: 'alert',
          title: 'Leak Detection Alert',
          message: 'Potential leak detected in container C001. Immediate inspection required.',
          timestamp: '2025-04-02T14:30:00',
          read: false
        },
        {
          id: 'N002',
          type: 'warning',
          title: 'Weather Advisory',
          message: 'Severe weather conditions expected along Houston-Dallas route. Consider rescheduling shipments.',
          timestamp: '2025-04-02T12:15:00',
          read: false
        },
        {
          id: 'N003',
          type: 'info',
          title: 'Order Confirmation',
          message: 'Order #ORD-7829 has been confirmed and scheduled for delivery on April 5, 2025.',
          timestamp: '2025-04-02T10:45:00',
          read: true
        },
        {
          id: 'N004',
          type: 'system',
          title: 'System Maintenance',
          message: 'Scheduled system maintenance on April 3, 2025, from 2:00 AM to 4:00 AM CST.',
          timestamp: '2025-04-01T16:20:00',
          read: true
        }
      ];
      
      setNotifications(notificationsData);
    } catch (err) {
      console.error('Error fetching notifications:', err);
    }
  };

  const markNotificationAsRead = async (notificationId) => {
    try {
      // Update local state
      setNotifications(prevNotifications => 
        prevNotifications.map(notification => 
          notification.id === notificationId 
            ? { ...notification, read: true } 
            : notification
        )
      );
      
      // In a real app, you would also update the server
      // await api.markNotificationAsRead(notificationId);
    } catch (err) {
      console.error('Error marking notification as read:', err);
    }
  };

  const fetchWeatherData = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 400));
      
      // Mock data
      const weatherData = {
        currentConditions: {
          temperature: 28,
          condition: 'Partly Cloudy',
          windSpeed: '15 mph',
          visibility: '10 miles'
        },
        forecast: [
          { day: 'Today', high: 30, low: 22, condition: 'Partly Cloudy' },
          { day: 'Tomorrow', high: 32, low: 24, condition: 'Sunny' },
          { day: 'Friday', high: 29, low: 23, condition: 'Thunderstorms' }
        ],
        alerts: [
          {
            type: 'warning',
            message: 'Thunderstorms expected in the Houston area on Friday. Potential for flash flooding.',
            issuedAt: '2025-04-02T09:00:00',
            expiresAt: '2025-04-03T09:00:00'
          }
        ],
        routeImpact: {
          delayRisk: 'Medium',
          recommendedAction: 'Consider alternative routes or schedule adjustments for Friday deliveries.'
        }
      };
      
      setWeatherData(weatherData);
    } catch (err) {
      console.error('Error fetching weather data:', err);
    }
  };

  const fetchCustomerOrders = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Mock data
      const ordersData = [
        {
          id: 'ORD-7829',
          customer: {
            id: 'CUST-001',
            name: 'Gulf Coast Refineries',
            contactPerson: 'Michael Chen',
            contactEmail: 'mchen@gulfcoast.example.com'
          },
          orderDate: '2025-04-01',
          deliveryDate: '2025-04-05',
          status: 'Processing',
          items: [
            { id: 'ITEM-001', name: 'Crude Oil Type A', quantity: '5000 gallons', unitPrice: '$45.50/gallon' },
            { id: 'ITEM-002', name: 'Natural Gas', quantity: '10000 cubic ft', unitPrice: '$3.75/cubic ft' }
          ],
          totalValue: '$227,500.00',
          shippingDetails: {
            address: '123 Refinery Rd, Houston, TX',
            method: 'Pipeline',
            trackingId: 'TRK-9283'
          }
        },
        {
          id: 'ORD-7830',
          customer: {
            id: 'CUST-002',
            name: 'Texas Energy Solutions',
            contactPerson: 'Sarah Johnson',
            contactEmail: 'sjohnson@texasenergy.example.com'
          },
          orderDate: '2025-04-01',
          deliveryDate: '2025-04-07',
          status: 'Confirmed',
          items: [
            { id: 'ITEM-003', name: 'Diesel Fuel', quantity: '3000 gallons', unitPrice: '$3.85/gallon' }
          ],
          totalValue: '$11,550.00',
          shippingDetails: {
            address: '456 Energy Blvd, Dallas, TX',
            method: 'Truck',
            trackingId: 'TRK-9284'
          }
        },
        {
          id: 'ORD-7831',
          customer: {
            id: 'CUST-003',
            name: 'Austin Power Plants',
            contactPerson: 'David Wilson',
            contactEmail: 'dwilson@austinpower.example.com'
          },
          orderDate: '2025-03-31',
          deliveryDate: '2025-04-04',
          status: 'In Transit',
          items: [
            { id: 'ITEM-004', name: 'Natural Gas', quantity: '15000 cubic ft', unitPrice: '$3.65/cubic ft' }
          ],
          totalValue: '$54,750.00',
          shippingDetails: {
            address: '789 Power Lane, Austin, TX',
            method: 'Pipeline',
            trackingId: 'TRK-9285'
          }
        }
      ];
      
      setCustomerOrders(ordersData);
    } catch (err) {
      console.error('Error fetching customer orders:', err);
    }
  };

  // Route optimization function
  const optimizeRoute = async (containerId, startLocation, endLocation) => {
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data
      const optimizedRouteData = {
        containerId,
        startLocation,
        endLocation,
        estimatedTime: '4 hours 15 minutes',
        fuelSavings: '12% compared to standard route',
        carbonReduction: '15% reduction in emissions',
        totalDistance: '245 miles',
        trafficConditions: 'Moderate congestion near Dallas',
        waypoints: [
          { lat: 29.7604, lng: -95.3698, name: 'Houston (Start)' },
          { lat: 30.1658, lng: -95.4494, name: 'The Woodlands' },
          { lat: 30.6744, lng: -95.5483, name: 'Huntsville' },
          { lat: 31.3149, lng: -95.5802, name: 'Centerville' },
          { lat: 32.0043, lng: -96.3972, name: 'Corsicana' },
          { lat: 32.7767, lng: -96.7970, name: 'Dallas (End)' }
        ]
      };
      
      return optimizedRouteData;
    } catch (err) {
      console.error('Error optimizing route:', err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Leak detection function
  const checkForLeaks = async (containerId) => {
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Mock data - randomly determine if leak is detected
      const leakDetected = Math.random() < 0.3; // 30% chance of leak
      
      const leakStatusData = {
        containerId,
        timestamp: new Date().toISOString(),
        leakDetected,
        severity: leakDetected ? 'Medium' : null,
        location: leakDetected ? 'Valve connection point' : null,
        recommendedAction: leakDetected 
          ? 'Immediate inspection required. Isolate container and prepare repair equipment.' 
          : 'Regular maintenance schedule can be maintained.'
      };
      
      return leakStatusData;
    } catch (err) {
      console.error('Error checking for leaks:', err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Analytics data fetching functions
  const fetchSalesData = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 600));
      
      // Mock data
      const salesData = {
        monthly: [
          { month: 'Jan', sales: 1250000 },
          { month: 'Feb', sales: 1380000 },
          { month: 'Mar', sales: 1420000 },
          { month: 'Apr', sales: 1520000 },
          { month: 'May', sales: 1680000 },
          { month: 'Jun', sales: 1790000 },
          { month: 'Jul', sales: 1850000 },
          { month: 'Aug', sales: 1920000 },
          { month: 'Sep', sales: 1860000 },
          { month: 'Oct', sales: 1750000 },
          { month: 'Nov', sales: 1630000 },
          { month: 'Dec', sales: 1580000 }
        ],
        quarterly: [
          { quarter: 'Q1', sales: 4050000 },
          { quarter: 'Q2', sales: 4990000 },
          { quarter: 'Q3', sales: 5630000 },
          { quarter: 'Q4', sales: 4960000 }
        ],
        byProduct: [
          { product: 'Crude Oil', percentage: 45 },
          { product: 'Natural Gas', percentage: 30 },
          { product: 'Diesel', percentage: 15 },
          { product: 'Gasoline', percentage: 10 }
        ],
        byRegion: [
          { region: 'South', percentage: 40 },
          { region: 'West', percentage: 25 },
          { region: 'Midwest', percentage: 20 },
          { region: 'Northeast', percentage: 15 }
        ],
        yearOverYear: {
          currentYear: 19620000,
          previousYear: 17850000,
          percentageChange: 9.9
        }
      };
      
      setSalesData(salesData);
    } catch (err) {
      console.error('Error fetching sales data:', err);
    }
  };

  const fetchPerformanceMetrics = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Mock data
      const performanceData = {
        kpis: [
          { 
            name: 'On-Time Delivery', 
            value: 94.2, 
            target: 95.0,
            trend: 'up',
            previousValue: 92.8
          },
          { 
            name: 'Inventory Accuracy', 
            value: 98.5, 
            target: 99.0,
            trend: 'stable',
            previousValue: 98.3
          },
          { 
            name: 'Order Fulfillment Rate', 
            value: 96.7, 
            target: 98.0,
            trend: 'up',
            previousValue: 95.1
          },
          { 
            name: 'Average Delivery Time', 
            value: 2.3, // days
            target: 2.0,
            trend: 'down',
            previousValue: 2.5
          },
          { 
            name: 'Customer Satisfaction', 
            value: 4.7, // out of 5
            target: 4.8,
            trend: 'up',
            previousValue: 4.5
          }
        ],
        operationalEfficiency: {
          fuelEfficiency: {
            current: 8.2, // miles per gallon
            target: 8.5,
            trend: 'up',
            previousValue: 7.9
          },
          maintenanceCosts: {
            current: 42500, // monthly average
            target: 40000,
            trend: 'down',
            previousValue: 45000
          },
          routeOptimization: {
            current: 87.5, // percentage
            target: 90.0,
            trend: 'up',
            previousValue: 85.0
          }
        },
        riskMetrics: {
          safetyIncidents: {
            current: 2, // last 30 days
            target: 0,
            trend: 'down',
            previousValue: 3
          },
          complianceScore: {
            current: 96.8, // percentage
            target: 98.0,
            trend: 'up',
            previousValue: 95.5
          },
          environmentalImpact: {
            current: 'Low',
            target: 'Low',
            trend: 'stable',
            previousValue: 'Low'
          }
        }
      };
      
      setPerformanceMetrics(performanceData);
    } catch (err) {
      console.error('Error fetching performance metrics:', err);
    }
  };

  const fetchForecastData = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 700));
      
      // Mock data
      const forecastData = {
        demandForecast: [
          { month: 'May', forecast: 1720000, lowerBound: 1650000, upperBound: 1790000 },
          { month: 'Jun', forecast: 1830000, lowerBound: 1750000, upperBound: 1910000 },
          { month: 'Jul', forecast: 1890000, lowerBound: 1800000, upperBound: 1980000 },
          { month: 'Aug', forecast: 1950000, lowerBound: 1860000, upperBound: 2040000 },
          { month: 'Sep', forecast: 1880000, lowerBound: 1790000, upperBound: 1970000 },
          { month: 'Oct', forecast: 1770000, lowerBound: 1680000, upperBound: 1860000 }
        ],
        priceTrends: [
          { product: 'Crude Oil', forecast: '+2.5%', confidence: 'High' },
          { product: 'Natural Gas', forecast: '+1.8%', confidence: 'Medium' },
          { product: 'Diesel', forecast: '+3.2%', confidence: 'Medium' },
          { product: 'Gasoline', forecast: '+2.9%', confidence: 'High' }
        ],
        marketInsights: [
          {
            title: 'Seasonal Demand Increase',
            description: 'Expected 15% increase in demand for diesel fuel during summer months due to increased transportation activity.',
            impact: 'High',
            recommendedAction: 'Increase inventory levels by early May to prepare for summer demand surge.'
          },
          {
            title: 'Regulatory Changes',
            description: 'New emissions standards taking effect in September may impact transportation costs.',
            impact: 'Medium',
            recommendedAction: 'Review compliance requirements and adjust logistics planning accordingly.'
          },
          {
            title: 'Supply Chain Disruption Risk',
            description: 'Potential disruptions in Gulf Coast refineries due to hurricane season (June-November).',
            impact: 'High',
            recommendedAction: 'Develop contingency plans for alternative supply routes and increase safety stock.'
          }
        ]
      };
      
      setForecastData(forecastData);
    } catch (err) {
      console.error('Error fetching forecast data:', err);
    }
  };

  const fetchAnomalyDetections = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 400));
      
      // Mock data
      const anomalyData = [
        {
          id: 'ANM-001',
          timestamp: '2025-04-01T14:22:36',
          type: 'Inventory',
          description: 'Unexpected 5% drop in container C002 inventory level within 30 minutes',
          severity: 'High',
          status: 'Investigating',
          assignedTo: 'Robert Johnson'
        },
        {
          id: 'ANM-002',
          timestamp: '2025-04-01T08:45:12',
          type: 'Transportation',
          description: 'Unusual route deviation for shipment #SH-7829',
          severity: 'Medium',
          status: 'Resolved',
          assignedTo: 'Maria Rodriguez',
          resolution: 'Driver confirmed road closure required detour'
        },
        {
          id: 'ANM-003',
          timestamp: '2025-03-31T16:10:45',
          type: 'Equipment',
          description: 'Temperature fluctuation in container C004 exceeding normal parameters',
          severity: 'Medium',
          status: 'Resolved',
          assignedTo: 'John Smith',
          resolution: 'Sensor calibration issue, maintenance performed'
        }
      ];
      
      setAnomalyDetections(anomalyData);
    } catch (err) {
      console.error('Error fetching anomaly detections:', err);
    }
  };

  // Team collaboration functions
  const fetchTeamMembers = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Mock data
      const teamData = [
        {
          id: 'EMP-001',
          name: 'John Smith',
          role: 'Operations Manager',
          department: 'Operations',
          email: 'jsmith@logistisync.example.com',
          phone: '(555) 123-4567',
          avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
          status: 'Available',
          location: 'Houston Office'
        },
        {
          id: 'EMP-002',
          name: 'Maria Rodriguez',
          role: 'Logistics Coordinator',
          department: 'Logistics',
          email: 'mrodriguez@logistisync.example.com',
          phone: '(555) 234-5678',
          avatar: 'https://randomuser.me/api/portraits/women/28.jpg',
          status: 'In Meeting',
          location: 'Dallas Office'
        },
        {
          id: 'EMP-003',
          name: 'Robert Johnson',
          role: 'Fleet Manager',
          department: 'Transportation',
          email: 'rjohnson@logistisync.example.com',
          phone: '(555) 345-6789',
          avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
          status: 'On Site',
          location: 'Field - Austin'
        },
        {
          id: 'EMP-004',
          name: 'Sarah Chen',
          role: 'Inventory Specialist',
          department: 'Inventory',
          email: 'schen@logistisync.example.com',
          phone: '(555) 456-7890',
          avatar: 'https://randomuser.me/api/portraits/women/36.jpg',
          status: 'Available',
          location: 'Houston Office'
        },
        {
          id: 'EMP-005',
          name: 'David Wilson',
          role: 'Safety Compliance Officer',
          department: 'Compliance',
          email: 'dwilson@logistisync.example.com',
          phone: '(555) 567-8901',
          avatar: 'https://randomuser.me/api/portraits/men/60.jpg',
          status: 'Do Not Disturb',
          location: 'Houston Office'
        }
      ];
      
      setTeamMembers(teamData);
    } catch (err) {
      console.error('Error fetching team members:', err);
    }
  };

  const fetchTasks = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 400));
      
      // Mock data
      const tasksData = [
        {
          id: 'TSK-001',
          title: 'Inspect Container C001 for Potential Leak',
          description: 'Conduct thorough inspection of Container C001 following leak detection alert. Document findings and recommend repairs if necessary.',
          priority: 'High',
          status: 'In Progress',
          dueDate: '2025-04-03',
          assignedTo: 'Robert Johnson',
          createdBy: 'John Smith',
          createdAt: '2025-04-02T14:35:00',
          category: 'Maintenance',
          attachments: [
            { name: 'Leak Detection Report.pdf', url: '#' },
            { name: 'Container C001 Specs.pdf', url: '#' }
          ],
          comments: [
            {
              author: 'John Smith',
              text: 'Please provide a detailed report with photos of any damaged areas.',
              timestamp: '2025-04-02T14:40:00'
            }
          ]
        },
        {
          id: 'TSK-002',
          title: 'Reschedule Deliveries Due to Weather Advisory',
          description: 'Review all scheduled deliveries for April 5-6 and coordinate with customers to reschedule due to severe weather forecast.',
          priority: 'Medium',
          status: 'Not Started',
          dueDate: '2025-04-04',
          assignedTo: 'Maria Rodriguez',
          createdBy: 'John Smith',
          createdAt: '2025-04-02T12:20:00',
          category: 'Logistics',
          attachments: [
            { name: 'Weather Advisory.pdf', url: '#' },
            { name: 'Delivery Schedule.xlsx', url: '#' }
          ],
          comments: []
        },
        {
          id: 'TSK-003',
          title: 'Prepare Monthly Inventory Report',
          description: 'Compile and analyze inventory data for March 2025. Identify trends and make recommendations for inventory optimization.',
          priority: 'Medium',
          status: 'Not Started',
          dueDate: '2025-04-05',
          assignedTo: 'Sarah Chen',
          createdBy: 'John Smith',
          createdAt: '2025-04-01T09:15:00',
          category: 'Reporting',
          attachments: [
            { name: 'Inventory Template.xlsx', url: '#' }
          ],
          comments: []
        },
        {
          id: 'TSK-004',
          title: 'Conduct Safety Training for New Drivers',
          description: 'Schedule and conduct safety training session for three new drivers joining next week. Cover emergency procedures and hazardous materials handling.',
          priority: 'High',
          status: 'Not Started',
          dueDate: '2025-04-08',
          assignedTo: 'David Wilson',
          createdBy: 'John Smith',
          createdAt: '2025-04-01T16:45:00',
          category: 'Training',
          attachments: [
            { name: 'Safety Training Materials.pdf', url: '#' },
            { name: 'New Driver Information.docx', url: '#' }
          ],
          comments: []
        },
        {
          id: 'TSK-005',
          title: 'Review and Approve Q2 Budget',
          description: 'Review departmental budget requests for Q2 2025 and finalize budget allocation.',
          priority: 'Medium',
          status: 'Completed',
          dueDate: '2025-03-31',
          assignedTo: 'John Smith',
          createdBy: 'John Smith',
          createdAt: '2025-03-25T10:30:00',
          completedAt: '2025-03-30T15:20:00',
          category: 'Administrative',
          attachments: [
            { name: 'Q2 Budget Draft.xlsx', url: '#' },
            { name: 'Department Requests.pdf', url: '#' }
          ],
          comments: [
            {
              author: 'John Smith',
              text: 'Budget approved with minor adjustments to maintenance allocation.',
              timestamp: '2025-03-30T15:25:00'
            }
          ]
        }
      ];
      
      setTasks(tasksData);
    } catch (err) {
      console.error('Error fetching tasks:', err);
    }
  };

  const fetchMessages = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Mock data
      const messagesData = [
        {
          id: 'MSG-001',
          sender: {
            id: 'EMP-002',
            name: 'Maria Rodriguez',
            avatar: 'https://randomuser.me/api/portraits/women/28.jpg'
          },
          content: 'I rescheduled the deliveries for Gulf Coast Refineries to April 8th due to the weather advisory. Customer has confirmed the new date.',
          timestamp: '2025-04-02T15:30:00',
          read: false,
          attachments: []
        },
        {
          id: 'MSG-002',
          sender: {
            id: 'EMP-003',
            name: 'Robert Johnson',
            avatar: 'https://randomuser.me/api/portraits/men/45.jpg'
          },
          content: 'Initial inspection of Container C001 shows a small leak at the valve connection. Ive isolated the container and will begin repairs this afternoon. Estimated completion time is 5:00 PM today.',
          timestamp: '2025-04-02T14:45:00',
          read: true,
          attachments: [
            { name: 'Leak_Photo_1.jpg', url: '#' },
            { name: 'Leak_Photo_2.jpg', url: '#' }
          ]
        },
        {
          id: 'MSG-003',
          sender: {
            id: 'EMP-005',
            name: 'David Wilson',
            avatar: 'https://randomuser.me/api/portraits/men/60.jpg'
          },
          content: 'Safety training for new drivers has been scheduled for April 7th at 9:00 AM in the Houston office training room. Please let me know if this conflicts with any other activities.',
          timestamp: '2025-04-02T11:20:00',
          read: true,
          attachments: []
        },
        {
          id: 'MSG-004',
          sender: {
            id: 'EMP-004',
            name: 'Sarah Chen',
            avatar: 'https://randomuser.me/api/portraits/women/36.jpg'
          },
          content: 'Ive noticed a discrepancy in the inventory records for Natural Gas. The system shows 12,000 cubic ft but the physical count indicates 11,500 cubic ft. Ill investigate further and provide an update by end of day.',
          timestamp: '2025-04-02T10:15:00',
          read: true,
          attachments: [
            { name: 'Inventory_Discrepancy_Report.pdf', url: '#' }
          ]
        }
      ];
      
      setMessages(messagesData);
    } catch (err) {
      console.error('Error fetching messages:', err);
    }
  };

  const fetchMeetings = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 350));
      
      // Mock data
      const meetingsData = [
        {
          id: 'MTG-001',
          title: 'Weekly Operations Review',
          description: 'Review operational performance metrics and address any issues from the previous week.',
          date: '2025-04-03',
          startTime: '09:00',
          endTime: '10:30',
          location: 'Conference Room A - Houston Office',
          organizer: {
            id: 'EMP-001',
            name: 'John Smith'
          },
          participants: [
            { id: 'EMP-001', name: 'John Smith', confirmed: true },
            { id: 'EMP-002', name: 'Maria Rodriguez', confirmed: true },
            { id: 'EMP-003', name: 'Robert Johnson', confirmed: true },
            { id: 'EMP-004', name: 'Sarah Chen', confirmed: true },
            { id: 'EMP-005', name: 'David Wilson', confirmed: false }
          ],
          agenda: [
            'Review KPIs from previous week',
            'Discuss operational challenges',
            'Review upcoming deliveries and logistics',
            'Safety and compliance updates',
            'Open discussion'
          ],
          documents: [
            { name: 'Weekly Performance Report.pdf', url: '#' },
            { name: 'Previous Meeting Minutes.docx', url: '#' }
          ]
        },
        {
          id: 'MTG-002',
          title: 'Emergency Response Planning',
          description: 'Review and update emergency response procedures for severe weather events.',
          date: '2025-04-04',
          startTime: '13:00',
          endTime: '15:00',
          location: 'Training Room - Houston Office',
          organizer: {
            id: 'EMP-005',
            name: 'David Wilson'
          },
          participants: [
            { id: 'EMP-001', name: 'John Smith', confirmed: true },
            { id: 'EMP-003', name: 'Robert Johnson', confirmed: true },
            { id: 'EMP-005', name: 'David Wilson', confirmed: true }
          ],
          agenda: [
            'Review current emergency response procedures',
            'Discuss lessons learned from previous incidents',
            'Update evacuation plans',
            'Assign emergency response roles',
            'Schedule emergency drills'
          ],
          documents: [
            { name: 'Emergency Response Manual.pdf', url: '#' },
            { name: 'Weather Emergency Protocols.docx', url: '#' }
          ]
        },
        {
          id: 'MTG-003',
          title: 'Customer Review: Gulf Coast Refineries',
          description: 'Quarterly review meeting with key customer to discuss service performance and future needs.',
          date: '2025-04-08',
          startTime: '10:00',
          endTime: '12:00',
          location: 'Virtual - Zoom Meeting',
          organizer: {
            id: 'EMP-001',
            name: 'John Smith'
          },
          participants: [
            { id: 'EMP-001', name: 'John Smith', confirmed: true },
            { id: 'EMP-002', name: 'Maria Rodriguez', confirmed: true },
            { id: 'CUST-001', name: 'Michael Chen (Gulf Coast Refineries)', confirmed: true }
          ],
          agenda: [
            'Review service performance metrics',
            'Discuss recent delivery rescheduling',
            'Present upcoming service enhancements',
            'Gather feedback on current services',
            'Discuss future requirements and opportunities'
          ],
          documents: [
            { name: 'Gulf Coast Refineries - Service Report.pdf', url: '#' },
            { name: 'Customer Feedback Summary.docx', url: '#' }
          ]
        }
      ];
      
      setMeetings(meetingsData);
    } catch (err) {
      console.error('Error fetching meetings:', err);
    }
  };

  // Sustainability functions
  const fetchCarbonFootprint = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 600));
      
      // Mock data
      const carbonData = {
        totalEmissions: {
          current: 1250, // tons CO2
          previous: 1320, // tons CO2
          change: -5.3 // percentage
        },
        monthlyTrend: [
          { month: 'Oct', emissions: 430 },
          { month: 'Nov', emissions: 410 },
          { month: 'Dec', emissions: 390 },
          { month: 'Jan', emissions: 420 },
          { month: 'Feb', emissions: 400 },
          { month: 'Mar', emissions: 380 },
          { month: 'Apr', emissions: 370 }
        ],
        bySource: [
          { source: 'Transportation', amount: 750 },
          { source: 'Facilities', amount: 320 },
          { source: 'Other', amount: 180 }
        ],
        reductionGoals: {
          annual: {
            target: 1150, // tons CO2
            progress: 65 // percentage
          },
          fiveYear: {
            target: 875, // tons CO2
            progress: 30 // percentage
          }
        },
        offsetPrograms: [
          {
            program: 'Reforestation Project - East Texas',
            contribution: 250, // tons CO2
            impact: 'High'
          },
          {
            program: 'Solar Energy Investment - Arizona',
            contribution: 180, // tons CO2
            impact: 'Medium'
          },
          {
            program: 'Reforestation Project - Louisiana',
            contribution: 120, // tons CO2
            impact: 'Medium'
          }
        ],
        recommendations: [
          'Optimize delivery routes to reduce fuel consumption by an estimated 8-10%',
          'Implement idle reduction policies for transport vehicles',
          'Upgrade facility lighting to LED to reduce energy consumption',
          'Install solar panels at Houston headquarters to offset 15% of electricity usage',
          'Increase participation in carbon offset programs to achieve carbon neutrality by 2030'
        ]
      };
      
      setCarbonFootprint(carbonData);
    } catch (err) {
      console.error('Error fetching carbon footprint data:', err);
    }
  };

  const fetchComplianceReports = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Mock data
      const reportsData = [
        {
          id: 'RPT-001',
          title: 'EPA Emissions Compliance Report',
          period: 'Q1 2025',
          submissionDate: '2025-04-15',
          status: 'In Preparation',
          regulatoryBody: 'Environmental Protection Agency',
          assignedTo: 'David Wilson',
          complianceScore: null,
          findings: [],
          documents: [
            { name: 'EPA Reporting Template.pdf', uploadDate: '2025-03-15' },
            { name: 'Emissions Data Q1 2025.xlsx', uploadDate: '2025-04-01' }
          ]
        },
        {
          id: 'RPT-002',
          title: 'DOT Hazardous Materials Transportation Report',
          period: 'Q4 2024',
          submissionDate: '2025-01-31',
          status: 'Completed',
          regulatoryBody: 'Department of Transportation',
          assignedTo: 'David Wilson',
          complianceScore: 97,
          findings: [
            {
              category: 'Documentation',
              status: 'Compliant',
              notes: 'All required documentation properly maintained and accessible.'
            },
            {
              category: 'Vehicle Inspections',
              status: 'Compliant',
              notes: 'All vehicles passed inspection requirements.'
            },
            {
              category: 'Driver Certifications',
              status: 'Minor Issue',
              notes: 'One drivers hazmat certification renewal was delayed but completed within grace period.'
            },
            {
              category: 'Incident Reporting',
              status: 'Compliant',
              notes: 'No reportable incidents during this period.'
            }
          ],
          documents: [
            { name: 'DOT Compliance Report Q4 2024.pdf', uploadDate: '2025-01-25' },
            { name: 'Vehicle Inspection Records.pdf', uploadDate: '2025-01-20' },
            { name: 'Driver Certification Status.xlsx', uploadDate: '2025-01-15' }
          ]
        },
        {
          id: 'RPT-003',
          title: 'OSHA Safety Compliance Audit',
          period: 'Annual 2024',
          submissionDate: '2025-02-28',
          status: 'Completed',
          regulatoryBody: 'Occupational Safety and Health Administration',
          assignedTo: 'David Wilson',
          complianceScore: 95,
          findings: [
            {
              category: 'Workplace Safety',
              status: 'Compliant',
              notes: 'All safety protocols properly implemented and documented.'
            },
            {
              category: 'Employee Training',
              status: 'Compliant',
              notes: 'All employees completed required safety training.'
            },
            {
              category: 'Hazard Communication',
              status: 'Minor Issue',
              notes: 'Some safety data sheets need updating to latest versions.'
            },
            {
              category: 'Emergency Procedures',
              status: 'Compliant',
              notes: 'Emergency procedures well-documented and regularly practiced.'
            },
            {
              category: 'Incident Reporting',
              status: 'Compliant',
              notes: 'All incidents properly reported and investigated.'
            }
          ],
          documents: [
            { name: 'OSHA Compliance Report 2024.pdf', uploadDate: '2025-02-25' },
            { name: 'Safety Training Records.xlsx', uploadDate: '2025-02-15' },
            { name: 'Incident Investigation Reports.pdf', uploadDate: '2025-02-10' }
          ]
        }
      ];
      
      setComplianceReports(reportsData);
    } catch (err) {
      console.error('Error fetching compliance reports:', err);
    }
  };

  // Document management functions
  const fetchDocumentLibrary = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 450));
      
      // Mock data
      const documentsData = [
        {
          id: 'DOC-001',
          title: 'Standard Operating Procedures - Petroleum Transport',
          fileType: 'PDF',
          category: 'Procedures',
          uploadDate: '2024-11-15',
          lastModified: '2025-03-10',
          size: '4.2 MB',
          author: 'David Wilson',
          version: '2.3',
          accessLevel: 'All Employees',
          description: 'Comprehensive guide for standard operating procedures related to petroleum transport, including loading, unloading, and in-transit monitoring.',
          tags: ['SOP', 'Transport', 'Safety', 'Petroleum'],
          status: 'Active'
        },
        {
          id: 'DOC-002',
          title: 'Emergency Response Plan',
          fileType: 'PDF',
          category: 'Safety',
          uploadDate: '2024-09-20',
          lastModified: '2025-02-15',
          size: '3.8 MB',
          author: 'David Wilson',
          version: '3.1',
          accessLevel: 'All Employees',
          description: 'Detailed emergency response procedures for various scenarios including spills, fires, natural disasters, and other emergencies.',
          tags: ['Emergency', 'Safety', 'Response', 'Procedures'],
          status: 'Active'
        },
        {
          id: 'DOC-003',
          title: 'Q1 2025 Financial Report',
          fileType: 'XLSX',
          category: 'Financial',
          uploadDate: '2025-04-01',
          lastModified: '2025-04-01',
          size: '1.5 MB',
          author: 'John Smith',
          version: '1.0',
          accessLevel: 'Management Only',
          description: 'Quarterly financial report including revenue, expenses, profit margins, and financial projections for Q2 2025.',
          tags: ['Financial', 'Quarterly', 'Report', 'Q1 2025'],
          status: 'Active'
        },
        {
          id: 'DOC-004',
          title: 'Customer Service Agreement - Gulf Coast Refineries',
          fileType: 'DOCX',
          category: 'Contracts',
          uploadDate: '2025-01-10',
          lastModified: '2025-01-10',
          size: '850 KB',
          author: 'Maria Rodriguez',
          version: '1.0',
          accessLevel: 'Management & Sales',
          description: 'Service agreement outlining terms, conditions, pricing, and service level agreements for Gulf Coast Refineries.',
          tags: ['Contract', 'Customer', 'Agreement', 'Gulf Coast'],
          status: 'Active'
        },
        {
          id: 'DOC-005',
          title: 'Vehicle Maintenance Schedule - 2025',
          fileType: 'XLSX',
          category: 'Maintenance',
          uploadDate: '2025-01-05',
          lastModified: '2025-03-15',
          size: '980 KB',
          author: 'Robert Johnson',
          version: '1.2',
          accessLevel: 'Transportation Department',
          description: 'Comprehensive maintenance schedule for all fleet vehicles, including preventive maintenance, inspections, and service history.',
          tags: ['Maintenance', 'Vehicles', 'Schedule', 'Fleet'],
          status: 'Active'
        },
        {
          id: 'DOC-006',
          title: 'Employee Handbook - 2025',
          fileType: 'PDF',
          category: 'HR',
          uploadDate: '2025-01-02',
          lastModified: '2025-01-02',
          size: '5.1 MB',
          author: 'HR Department',
          version: '4.0',
          accessLevel: 'All Employees',
          description: 'Comprehensive employee handbook covering company policies, procedures, benefits, and expectations.',
          tags: ['HR', 'Policies', 'Handbook', 'Employees'],
          status: 'Active'
        },
        {
          id: 'DOC-007',
          title: 'Inventory Management Best Practices',
          fileType: 'PDF',
          category: 'Procedures',
          uploadDate: '2024-10-12',
          lastModified: '2025-02-20',
          size: '2.3 MB',
          author: 'Sarah Chen',
          version: '2.1',
          accessLevel: 'Inventory Department',
          description: 'Guide to inventory management best practices, including stock rotation, inventory counts, and optimization strategies.',
          tags: ['Inventory', 'Management', 'Best Practices', 'Procedures'],
          status: 'Active'
        },
        {
          id: 'DOC-008',
          title: 'Safety Training Materials - Hazardous Materials Handling',
          fileType: 'PPTX',
          category: 'Training',
          uploadDate: '2024-11-05',
          lastModified: '2025-03-01',
          size: '8.7 MB',
          author: 'David Wilson',
          version: '3.2',
          accessLevel: 'All Employees',
          description: 'Training materials for hazardous materials handling, including presentation slides, exercises, and assessment materials.',
          tags: ['Training', 'Safety', 'Hazardous Materials', 'HAZMAT'],
          status: 'Active'
        }
      ];
      
      setDocumentLibrary(documentsData);
    } catch (err) {
      console.error('Error fetching document library:', err);
    }
  };

  // Initialize data on component mount
  useEffect(() => {
    // Fetch initial data if needed
    if (isAuthenticated) {
      fetchContainers();
      fetchNotifications();
      fetchWeatherData();
      fetchCustomerOrders();
    }
  }, [isAuthenticated]);

  // Provide all state and functions to children
  return (
    <AppContext.Provider
      value={{
        // User state
        user,
        isAuthenticated,
        loading,
        error,
        login,
        logout,
        predictiveAnalytics,
        fetchPredictiveAnalytics,

        
        // Container data
        containers,
        fetchContainers,
        inventoryData,
        fetchInventoryLevels,
        transportLogs,
        fetchTransportLogs,
        optimizeRoute,
        checkForLeaks,
        
        // Notifications
        notifications,
        fetchNotifications,
        markNotificationAsRead,
        
        // Weather data
        weatherData,
        fetchWeatherData,
        
        // Customer orders
        customerOrders,
        fetchCustomerOrders,
        
        // Analytics data
        salesData,
        fetchSalesData,
        financialMetrics,         
  fetchFinancialMetrics,    
        performanceMetrics,
        fetchPerformanceMetrics,
        forecastData,
        fetchForecastData,
        anomalyDetections,
        fetchAnomalyDetections,
        
        // Team collaboration data
        teamMembers,
fetchTeamMembers,
chatMessages, // ✅ include this too if not already
fetchChatMessages,
sendChatMessage, // ✅ add this line
        tasks,
        fetchTasks,
        messages,
        fetchMessages,
        meetings,
        fetchMeetings,
        
        // Sustainability data
        carbonFootprint,
        fetchCarbonFootprint,
        complianceReports,
        fetchComplianceReports,
        
        // Document management data
        documentLibrary,
        fetchDocumentLibrary
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
