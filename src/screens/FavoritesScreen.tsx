import React, { useMemo } from "react";
import { FlatList, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { useFavorites } from "../context/FavoritesContext";
import { ListingCard } from "../components/ListingCard";
import { useListings } from "../context/ListingsContext";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export function FavoritesScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { favoriteIds } = useFavorites();
  const { listings } = useListings();

  const favorites = useMemo(
    () => listings.filter((x) => favoriteIds.has(x.id)),
    [favoriteIds, listings]
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.h1}>Favorites</Text>

        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ListingCard
              item={item}
              onPress={() =>
                navigation.navigate("ListingDetails", { id: item.id })
              }
            />
          )}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={{ paddingVertical: 24 }}>
              <Text style={{ color: "#6B7280", textAlign: "center" }}>
                Još nemaš spašenih oglasa.
              </Text>
            </View>
          }
          contentContainerStyle={{ paddingBottom: 24 }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F6F7FB" },
  container: { flex: 1, padding: 16 },
  h1: { fontSize: 22, fontWeight: "900", color: "#111827", marginBottom: 10 },
});
