import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/Ionicons";
import DashboardScreen from "../screens/DashboardScreen";
import ProfileScreen from "../screens/ProfileScreen";
import NotificationScreen from "../screens/NotificationScreen";
import PortfolioScreen from "../screens/PortfolioScreen";
const Tab = createBottomTabNavigator();

function TabNavigation() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: "#0A84FF",
        tabBarInactiveTintColor: "#444",
        tabBarStyle: {
          backgroundColor: "#fff",
          height: 60,
          paddingBottom: 6,
          paddingTop: 5,
        },

        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === "dashboard") {
            iconName = focused ? "pie-chart" : "pie-chart-outline";
          } else if (route.name === "portfolio") {
            iconName = focused ? "star" : "star-outline";
          } else if (route.name === "notification") {
            iconName = focused ? "receipt" : "receipt-outline";
          } else if (route.name === "Profile") {
            iconName = focused ? "person" : "person-outline";
          }

          return <Icon name={iconName} size={24} color={color} />;
        },
      })}
    >
      <Tab.Screen
          name="dashboard"
          component={DashboardScreen}
          options={{
            tabBarLabel: 'Dashboard',
            tabBarLabelStyle: {
              fontSize: 14,
              fontWeight: 'bold',
              color: '#454545',      // Text Color
            },
            tabBarIcon: ({ focused }) => (
              <Icon
                name="home"
                size={24}
                color={focused ? '#4a90e2' : '#999'} // Active / Inactive color
              />
            ),
          }}
        />
      <Tab.Screen
        name="portfolio"
        component={PortfolioScreen}
        options={{
          tabBarLabel: "Portfolio",
          tabBarLabelStyle: {
              fontSize: 14,
              fontWeight: 'bold',
              color: '#454545',      // Text Color
            },
          tabBarIcon: ({ color, size }) => (
            <Icon name="briefcase-outline" size={size} color={color} />
          ),
        }}
      />

  <Tab.Screen
    name="notification"
    component={NotificationScreen}
    options={{
      tabBarLabel: "Alerts",
      tabBarLabelStyle: {
              fontSize: 14,
              fontWeight: 'bold',
              color: '#454545',      // Text Color
            },
      tabBarIcon: ({ color, size }) => (
        <Icon name="notifications-outline" size={size} color={color} />
      ),
    }}
  />

  <Tab.Screen
    name="Profile"
    component={ProfileScreen}
    options={{
      tabBarLabel: "Profile",
      tabBarLabelStyle: {
              fontSize: 14,
              fontWeight: 'bold',
              color: '#454545',      // Text Color
            },
      tabBarIcon: ({ color, size }) => (
        <Icon name="person-outline" size={size} color={color} />
      ),
    }}
  />
    </Tab.Navigator>
  );
}

export default TabNavigation;
