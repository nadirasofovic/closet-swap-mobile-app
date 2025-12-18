import React, { useMemo } from "react";
import { Image, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { useListings } from "../context/ListingsContext";

type Props = NativeStackScreenProps<RootStackParamList, "ListingDetails">;

export function ListingDetailsScreen({ route }: Props) {
  const { listings } = useListings();

  const listing = useMemo(
    () => listings.find((x) => x.id === route.params.id),
    [listings, route.params.id]
  );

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
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F6F7FB" },
  image: { width: "100%", height: 360, backgroundColor: "#E5E7EB" },
  container: { padding: 16, gap: 8 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  brand: { fontSize: 14, fontWeight: "800", color: "#111827" },
  price: { fontSize: 16, fontWeight: "900", color: "#111827" },
  title: { fontSize: 18, fontWeight: "800", color: "#111827" },
  meta: { fontSize: 13, color: "#6B7280" },
});
