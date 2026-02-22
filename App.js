import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { AppContextProvider } from './AppContext';
import { AppProvider } from './AppContext'; // ✅ This matches your export

import LoginScreen from './LoginScreen';
import MainDashboard from './MainDashboard';
import AnalyticsScreen from './AnalyticsScreen';
import TeamCollaborationScreen from './TeamCollaborationScreen';
import SustainabilityScreen from './SustainabilityScreen';
import DocumentManagementScreen from './DocumentManagementScreen';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  SafeAreaView,
  Dimensions,
  Image,
  Animated,
  Platform,
  Alert,
  Modal,
} from 'react-native';
// Create navigators
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Main tab navigator for authenticated users
function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          let IconComponent = Ionicons;

          if (route.name === 'Dashboard') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Analytics') {
            iconName = focused ? 'analytics' : 'analytics-outline';
          } else if (route.name === 'Team') {
            iconName = focused ? 'people' : 'people-outline';
          } else if (route.name === 'Sustainability') {
            IconComponent = FontAwesome5;
            iconName = 'leaf';
          } else if (route.name === 'Documents') {
            IconComponent = MaterialIcons;
            iconName = 'file-copy';
          }

          return <IconComponent name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#FF6600',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerShown: false,
      })}
    >
<Tab.Screen 
  name="Dashboard" 
  component={MainDashboard} 
  options={{ 
    tabBarLabel: () => null,
    tabBarIcon: ({ color, size }) => (
      <View title="Dashboard">
        <Ionicons name="home-outline" size={size} color={color} />
      </View>
    ),
  }} 
/>
<Tab.Screen 
  name="Analytics" 
  component={AnalyticsScreen} 
  options={{ 
    tabBarLabel: () => null,
    tabBarIcon: ({ color, size }) => (
      <View title="Analytics">
        <Ionicons name="analytics-outline" size={size} color={color} />
      </View>
    ),
  }} 
/>
<Tab.Screen 
  name="Team" 
  component={TeamCollaborationScreen} 
  options={{ 
    tabBarLabel: () => null,
    tabBarIcon: ({ color, size }) => (
      <View title="Team">
        <Ionicons name="people-outline" size={size} color={color} />
      </View>
    ),
  }} 
/>
<Tab.Screen 
  name="Sustainability" 
  component={SustainabilityScreen} 
  options={{ 
    tabBarLabel: () => null,
    tabBarIcon: ({ color, size }) => (
      <View title="Sustainability">
        <FontAwesome5 name="leaf" size={size} color={color} />
      </View>
    ),
  }} 
/>
<Tab.Screen 
  name="Documents" 
  component={DocumentManagementScreen} 
  options={{ 
    tabBarLabel: () => null,
    tabBarIcon: ({ color, size }) => (
      <View title="Documents">
        <MaterialIcons name="insert-drive-file" size={size} color={color} />
      </View>
    ),
  }} 
/>


    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <AppContextProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Stack.Navigator initialRouteName="Login">
          <Stack.Screen 
            name="Login" 
            component={LoginScreen} 
            options={{ headerShown: false }}
          />
          <Stack.Screen 
            name="MainApp" 
            component={MainTabNavigator} 
            options={{ headerShown: false }}
          />
          
        </Stack.Navigator>
      </NavigationContainer>
    </AppContextProvider>
  );
}
