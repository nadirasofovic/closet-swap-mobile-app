import React, { useMemo } from "react";
import {
  Alert,
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { useListings } from "../context/ListingsContext";
import { useFavorites } from "../context/FavoritesContext";

type Props = NativeStackScreenProps<RootStackParamList, "ListingDetails">;

export function ListingDetailsScreen({ route, navigation }: Props) {
  const { listings, removeListing } = useListings();
  const { removeFavorite } = useFavorites();

  const listing = useMemo(
    () => listings.find((x) => x.id === route.params.id),
    [listings, route.params.id]
  );

  const onDelete = () => {
    if (!listing) return;

    Alert.alert("Delete listing?", "Ovo će trajno obrisati oglas.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          removeListing(listing.id);
          removeFavorite(listing.id);
          navigation.goBack();
        },
      },
    ]);
  };

  if (!listing) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          <Text style={styles.title}>Oglas nije pronađen.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <Image source={{ uri: listing.imageUrl }} style={styles.image} />

      <View style={styles.container}>
        <View style={styles.row}>
          <Text style={styles.brand}>{listing.brand}</Text>
          <Text style={styles.price}>{listing.priceKM} KM</Text>
        </View>

        <Text style={styles.title}>{listing.title}</Text>

        <Text style={styles.meta}>
          {listing.size} • {listing.condition} • {listing.location}
        </Text>

        <Pressable
          onPress={() => navigation.navigate("EditListing", { id: listing.id })}
          style={({ pressed }) => [styles.editBtn, pressed && { opacity: 0.9 }]}
        >
          <Text style={styles.editText}>Edit listing</Text>
        </Pressable>

        <Pressable
          onPress={onDelete}
          style={({ pressed }) => [styles.deleteBtn, pressed && { opacity: 0.9 }]}
        >
          <Text style={styles.deleteText}>Delete listing</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F6F7FB" },
  image: { width: "100%", height: 360, backgroundColor: "#E5E7EB" },
  container: { padding: 16, gap: 10 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  brand: { fontSize: 14, fontWeight: "800", color: "#111827" },
  price: { fontSize: 16, fontWeight: "900", color: "#111827" },
  title: { fontSize: 18, fontWeight: "800", color: "#111827" },
  meta: { fontSize: 13, color: "#6B7280" },

  editBtn: {
    marginTop: 12,
    backgroundColor: "#111827",
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: "center",
  },
  editText: { color: "#fff", fontWeight: "900" },

  deleteBtn: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#FCA5A5",
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: "center",
  },
  deleteText: { color: "#DC2626", fontWeight: "900" },
});
