import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';

// Screens
import HomeScreen from './screens/HomeScreen';
import MonitorScreen from './screens/MonitorScreen';
import StatisticsScreen from './screens/StatisticsScreen';
import ProfileScreen from './screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: '#0D7C66',
            tabBarInactiveTintColor: '#8FA8A3',
            tabBarStyle: {
              backgroundColor: '#FFFFFF',
              borderTopWidth: 0,
              elevation: 8,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: -2 },
              shadowOpacity: 0.1,
              shadowRadius: 8,
              height: 70,
              paddingBottom: 10,
              paddingTop: 10,
            },
            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: '600',
              marginTop: 4,
            },
          }}
        >
          <Tab.Screen
            name="Home"
            component={HomeScreen}
            options={{
              tabBarLabel: 'Asosiy',
              tabBarIcon: ({ color, size }) => (
                <TabIcon icon="🏠" color={color} />
              ),
            }}
          />
          <Tab.Screen
            name="Monitor"
            component={MonitorScreen}
            options={{
              tabBarLabel: 'Monitoring',
              tabBarIcon: ({ color, size }) => (
                <TabIcon icon="📊" color={color} />
              ),
            }}
          />
          <Tab.Screen
            name="Statistics"
            component={StatisticsScreen}
            options={{
              tabBarLabel: 'Statistika',
              tabBarIcon: ({ color, size }) => (
                <TabIcon icon="📈" color={color} />
              ),
            }}
          />
          <Tab.Screen
            name="Profile"
            component={ProfileScreen}
            options={{
              tabBarLabel: 'Profil',
              tabBarIcon: ({ color, size }) => (
                <TabIcon icon="⚙️" color={color} />
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </>
  );
}

// Simple Tab Icon Component
const TabIcon = ({ icon, color }) => {
  return (
    <span style={{ fontSize: 24 }}>{icon}</span>
  );
};
