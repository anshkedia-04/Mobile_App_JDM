import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { theme } from './src/data/dummyData';

// Import Screens
import HomeScreen from './src/screens/HomeScreen';
import ServicesScreen from './src/screens/ServicesScreen';
import ReviewsScreen from './src/screens/ReviewsScreen';
import BookingScreen from './src/screens/BookingScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.background} />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;

              if (route.name === 'Home') {
                iconName = focused ? 'home' : 'home-outline';
              } else if (route.name === 'Services') {
                iconName = focused ? 'car-sport' : 'car-sport-outline';
              } else if (route.name === 'Reviews') {
                iconName = focused ? 'star' : 'star-outline';
              } else if (route.name === 'Booking') {
                iconName = focused ? 'calendar' : 'calendar-outline';
              }

              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: theme.colors.primary,
            tabBarInactiveTintColor: theme.colors.textSecondary,
            tabBarStyle: {
              backgroundColor: theme.colors.surface,
              borderTopColor: theme.colors.border,
              paddingBottom: 5,
              height: 60,
            },
            headerStyle: {
              backgroundColor: theme.colors.surface,
              borderBottomColor: theme.colors.border,
              borderBottomWidth: 1,
            },
            headerTintColor: theme.colors.text,
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            tabBarShowLabel: true,
          })}
        >
          <Tab.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
          <Tab.Screen name="Services" component={ServicesScreen} />
          <Tab.Screen name="Reviews" component={ReviewsScreen} />
          <Tab.Screen name="Booking" component={BookingScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </>
  );
}
