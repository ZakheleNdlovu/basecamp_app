import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import ServicesScreen from '../screens/ServicesScreen';
import ServiceDetailScreen from '../screens/ServiceDetailScreen';
import AboutScreen from '../screens/AboutScreen';
import ContactScreen from '../screens/ContactScreen';
import { Ionicons } from '@expo/vector-icons';
import theme from '../theme/theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function TabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerStyle: { backgroundColor: theme.colors.primary },
                headerTintColor: '#fff',
                headerShown: false,
                tabBarActiveTintColor: '#fff',
                tabBarInactiveTintColor: '#c7d2fe',
                tabBarStyle: { backgroundColor: theme.colors.primary },
                tabBarIcon: ({ focused, size }) => {
                    let iconName = 'home';
                    if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
                    if (route.name === 'Services') iconName = focused ? 'grid' : 'grid-outline';
                    if (route.name === 'Contact') iconName = focused ? 'call' : 'call-outline';
                    if (route.name === 'About') iconName = focused ? 'information-circle' : 'information-circle-outline';
                    return <Ionicons name={iconName} size={size} color={'#fff'} />;
                },
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Services" component={ServicesScreen} />
            <Tab.Screen name="Contact" component={ContactScreen} />
            <Tab.Screen name="About" component={AboutScreen} />
        </Tab.Navigator>
    );
}

export default function RootNavigator() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen
                name="Root"
                component={TabNavigator}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="ServiceDetail"
                component={ServiceDetailScreen}
                options={({ route }) => ({
                    title: route?.params?.title || 'Service',
                    headerStyle: { backgroundColor: theme.colors.primary },
                    headerTintColor: '#fff',
                })}
            />
        </Stack.Navigator>
    );
}