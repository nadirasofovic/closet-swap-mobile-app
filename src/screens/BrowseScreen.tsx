import React, { useMemo, useState } from "react";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { ListingCard } from "../components/ListingCard";
import { useListings } from "../context/ListingsContext";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const SIZES = ["All", "S", "M", "L", "38", "One size"] as const;
const BRANDS = ["All", "Zara", "Nike", "Bershka", "H&M"] as const;
const MAX_PRICES = ["All", "30", "50", "80"] as const;

export function BrowseScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { listings } = useListings();

  const [query, setQuery] = useState("");
  const [size, setSize] = useState<(typeof SIZES)[number]>("All");
  const [brand, setBrand] = useState<(typeof BRANDS)[number]>("All");
  const [maxPrice, setMaxPrice] = useState<(typeof MAX_PRICES)[number]>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return listings.filter((x) => {
      const matchesQuery =
        q.length === 0 ||
        x.title.toLowerCase().includes(q) ||
        x.brand.toLowerCase().includes(q) ||
        x.location.toLowerCase().includes(q);

      const matchesSize = size === "All" || x.size === size;
      const matchesBrand = brand === "All" || x.brand === brand;

      const matchesPrice = maxPrice === "All" || x.priceKM <= Number(maxPrice);

      return matchesQuery && matchesSize && matchesBrand && matchesPrice;
    });
  }, [listings, query, size, brand, maxPrice]); // ✅ listings mora biti ovdje

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.h1}>ClosetSwap</Text>

        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search brand, title, city…"
          placeholderTextColor="#9CA3AF"
          style={styles.search}
        />

        <View style={styles.filters}>
          <FilterGroup label="Size" options={SIZES} value={size} onChange={setSize} />
          <FilterGroup label="Brand" options={BRANDS} value={brand} onChange={setBrand} />
          <FilterGroup
            label="Max KM"
            options={MAX_PRICES}
            value={maxPrice}
            onChange={setMaxPrice}
          />
        </View>

        <FlatList
          data={filtered}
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
                Nema rezultata za odabrane filtere.
              </Text>
            </View>
          }
          contentContainerStyle={{ paddingBottom: 24 }}
        />
      </View>
    </SafeAreaView>
  );
}

function FilterGroup<T extends readonly string[]>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: T;
  value: T[number];
  onChange: (v: T[number]) => void;
}) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={styles.filterLabel}>{label}</Text>
      <View style={styles.chipsRow}>
        {options.map((opt) => {
          const active = opt === value;
          return (
            <Pressable
              key={opt}
              onPress={() => onChange(opt)}
              style={({ pressed }) => [
                styles.chip,
                active && styles.chipActive,
                pressed && { opacity: 0.9 },
              ]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {opt}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F6F7FB" },
  container: { flex: 1, padding: 16 },

  h1: {
    fontSize: 22,
    fontWeight: "900",
    color: "#111827",
    marginBottom: 10,
  },

  search: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ECECEC",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#111827",
    marginBottom: 12,
  },

  filters: { gap: 12, marginBottom: 12 },

  filterLabel: { fontSize: 12, fontWeight: "800", color: "#6B7280" },

  chipsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },

  chip: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ECECEC",
  },

  chipActive: {
    backgroundColor: "#111827",
    borderColor: "#111827",
  },

  chipText: { fontSize: 12, fontWeight: "700", color: "#111827" },
  chipTextActive: { color: "#fff" },
});
