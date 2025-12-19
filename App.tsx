import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList, TabParamList } from "./src/navigation/types";
import { BrowseScreen } from "./src/screens/BrowseScreen";
import { ListingDetailsScreen } from "./src/screens/ListingDetailsScreen";
import { FavoritesScreen } from "./src/screens/FavoritesScreen";
import { SellScreen } from "./src/screens/SellScreen";
import { EditListingScreen } from "./src/screens/EditListingScreen"; 
import { FavoritesProvider } from "./src/context/FavoritesContext";
import { ListingsProvider } from "./src/context/ListingsContext";
import { View, Text } from "react-native";

function ProfileScreen() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Profile (coming)</Text>
    </View>
  );
}

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function Tabs() {
  return (
    <Tab.Navigator screenOptions={{ headerTitleAlign: "center" }}>
      <Tab.Screen name="Browse" component={BrowseScreen} />
      <Tab.Screen name="Sell" component={SellScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <FavoritesProvider>
      <ListingsProvider>
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />

            <Stack.Screen
              name="ListingDetails"
              component={ListingDetailsScreen}
              options={{ title: "Oglas" }}
            />

            <Stack.Screen
              name="EditListing"
              component={EditListingScreen}
              options={{ title: "Edit listing" }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </ListingsProvider>
    </FavoritesProvider>
  );
}
