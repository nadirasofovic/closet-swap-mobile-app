import React, { useMemo } from "react";
import { Alert, FlatList, Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { useListings } from "../context/ListingsContext";
import { useFavorites } from "../context/FavoritesContext";
import { ListingCard } from "../components/ListingCard";

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function ProfileScreen() {
  const navigation = useNavigation<Nav>();
  const { listings, removeListing } = useListings();
  const { removeFavorite } = useFavorites();

  const myListings = useMemo(
    () => listings.filter((x) => x.ownerId === "me"),
    [listings]
  );

  const onDelete = (id: string) => {
    Alert.alert("Delete listing?", "Ovo će trajno obrisati oglas.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          removeListing(id);
          removeFavorite(id);
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.h1}>My Listings</Text>

        <FlatList
          data={myListings}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={{ marginBottom: 12 }}>
              <ListingCard
                item={item}
                onPress={() => navigation.navigate("ListingDetails", { id: item.id })}
              />

              <View style={styles.actionsRow}>
                <Pressable
                  onPress={() => navigation.navigate("EditListing", { id: item.id })}
                  style={({ pressed }) => [styles.editBtn, pressed && { opacity: 0.9 }]}
                >
                  <Text style={styles.editText}>Edit</Text>
                </Pressable>

                <Pressable
                  onPress={() => onDelete(item.id)}
                  style={({ pressed }) => [styles.deleteBtn, pressed && { opacity: 0.9 }]}
                >
                  <Text style={styles.deleteText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          )}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={{ paddingVertical: 24 }}>
              <Text style={{ color: "#6B7280", textAlign: "center" }}>
                Još nemaš svojih oglasa. Dodaj prvi u Sell tabu.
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

  actionsRow: { flexDirection: "row", gap: 10, marginTop: 10 },
  editBtn: {
    flex: 1,
    backgroundColor: "#111827",
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: "center",
  },
  editText: { color: "#fff", fontWeight: "900" },

  deleteBtn: {
    flex: 1,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#FCA5A5",
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: "center",
  },
  deleteText: { color: "#DC2626", fontWeight: "900" },
});
