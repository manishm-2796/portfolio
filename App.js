import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import {
  HomeScreen,
  SkillsScreen,
  ProjectsScreen,
  ExperienceScreen,
  ContactScreen,
} from './src/screens';
import { COLORS, SIZES } from './src/constants/theme';

const Tab = createBottomTabNavigator();

const TabBarBackground = () => (
  <View style={styles.tabBarBackground}>
    <LinearGradient
      colors={['rgba(15, 23, 42, 0.95)', 'rgba(15, 23, 42, 1)']}
      style={StyleSheet.absoluteFill}
    />
  </View>
);

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;

              switch (route.name) {
                case 'Home':
                  iconName = focused ? 'home' : 'home-outline';
                  break;
                case 'Skills':
                  iconName = focused ? 'code-slash' : 'code-slash-outline';
                  break;
                case 'Projects':
                  iconName = focused ? 'briefcase' : 'briefcase-outline';
                  break;
                case 'Experience':
                  iconName = focused ? 'trophy' : 'trophy-outline';
                  break;
                case 'Contact':
                  iconName = focused ? 'mail' : 'mail-outline';
                  break;
                default:
                  iconName = 'ellipse';
              }

              return (
                <View style={focused ? styles.activeTab : null}>
                  <Ionicons name={iconName} size={size} color={color} />
                </View>
              );
            },
            tabBarActiveTintColor: COLORS.primary,
            tabBarInactiveTintColor: COLORS.textMuted,
            tabBarStyle: styles.tabBar,
            tabBarLabelStyle: styles.tabBarLabel,
            tabBarBackground: () => <TabBarBackground />,
          })}
        >
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="Skills" component={SkillsScreen} />
          <Tab.Screen name="Projects" component={ProjectsScreen} />
          <Tab.Screen name="Experience" component={ExperienceScreen} />
          <Tab.Screen name="Contact" component={ContactScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    height: 70,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    paddingBottom: 10,
    paddingTop: 10,
  },
  tabBarLabel: {
    fontSize: 10,
    fontWeight: '500',
  },
  tabBarBackground: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  activeTab: {
    backgroundColor: COLORS.primary + '20',
    padding: 8,
    borderRadius: 12,
    marginBottom: -4,
  },
});
