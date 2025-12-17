import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Listing } from "../types/listing";

type Props = {
  item: Listing;
  onPress: () => void;
};

export function ListingCard({ item, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && { opacity: 0.9 }]}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      <View style={styles.meta}>
        <View style={styles.topRow}>
          <Text style={styles.brand} numberOfLines={1}>{item.brand}</Text>
          <Text style={styles.price}>{item.priceKM} KM</Text>
        </View>

        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>

        <View style={styles.bottomRow}>
          <Text style={styles.small}>{item.size} • {item.condition}</Text>
          <Text style={styles.small}>{item.location}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#ECECEC",
  },
  image: {
    width: "100%",
    height: 210,
    backgroundColor: "#F3F4F6",
  },
  meta: {
    padding: 12,
    gap: 6,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  brand: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
    flex: 1,
  },
  price: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111827",
  },
  title: {
    fontSize: 14,
    color: "#111827",
    fontWeight: "600",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  small: {
    fontSize: 12,
    color: "#6B7280",
  },
});
