import React, { useMemo, useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { useListings } from "../context/ListingsContext";
import { ListingCondition } from "../types/listing";

const CONDITIONS: ListingCondition[] = ["New", "Like New", "Good", "Fair"];

type Props = NativeStackScreenProps<RootStackParamList, "EditListing">;

export function EditListingScreen({ route, navigation }: Props) {
  const { listings, updateListing } = useListings();

  const listing = useMemo(
    () => listings.find((x) => x.id === route.params.id),
    [listings, route.params.id]
  );

  const [title, setTitle] = useState(listing?.title ?? "");
  const [brand, setBrand] = useState(listing?.brand ?? "");
  const [size, setSize] = useState(listing?.size ?? "");
  const [priceKM, setPriceKM] = useState(listing ? String(listing.priceKM) : "");
  const [location, setLocation] = useState(listing?.location ?? "");
  const [condition, setCondition] = useState<ListingCondition>(listing?.condition ?? "Good");
  const [imageUrl, setImageUrl] = useState(listing?.imageUrl ?? "");

  if (!listing) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          <Text style={styles.h1}>Listing not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const save = () => {
    if (!title.trim() || !brand.trim() || !size.trim() || !priceKM.trim() || !location.trim()) {
      Alert.alert("Missing fields", "Popuni sva obavezna polja.");
      return;
    }

    const price = Number(priceKM);
    if (Number.isNaN(price) || price <= 0) {
      Alert.alert("Invalid price", "Cijena mora biti broj veći od 0.");
      return;
    }

    updateListing(listing.id, {
      title: title.trim(),
      brand: brand.trim(),
      size: size.trim(),
      priceKM: price,
      location: location.trim(),
      condition,
      imageUrl: imageUrl.trim() || listing.imageUrl,
    });

    Alert.alert("Saved", "Oglas je ažuriran!");
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.h1}>Edit listing</Text>

        <View style={styles.previewWrap}>
          <Image source={{ uri: imageUrl || listing.imageUrl }} style={styles.preview} />
        </View>

        <Field label="Title" value={title} onChangeText={setTitle} />
        <Field label="Brand" value={brand} onChangeText={setBrand} />
        <Field label="Size" value={size} onChangeText={setSize} />
        <Field label="Price (KM)" value={priceKM} onChangeText={setPriceKM} keyboardType="numeric" />
        <Field label="Location" value={location} onChangeText={setLocation} />
        <Field label="Image URL" value={imageUrl} onChangeText={setImageUrl} />

        <Text style={styles.label}>Condition</Text>
        <View style={styles.row}>
          {CONDITIONS.map((c) => {
            const active = c === condition;
            return (
              <Pressable
                key={c}
                onPress={() => setCondition(c)}
                style={({ pressed }) => [
                  styles.chip,
                  active && styles.chipActive,
                  pressed && { opacity: 0.9 },
                ]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{c}</Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable onPress={save} style={({ pressed }) => [styles.button, pressed && { opacity: 0.9 }]}>
          <Text style={styles.buttonText}>Save changes</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function Field(props: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  keyboardType?: "default" | "numeric";
}) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={styles.label}>{props.label}</Text>
      <TextInput
        value={props.value}
        onChangeText={props.onChangeText}
        keyboardType={props.keyboardType ?? "default"}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F6F7FB" },
  container: { padding: 16, gap: 12, paddingBottom: 30 },
  h1: { fontSize: 22, fontWeight: "900", color: "#111827" },
  label: { fontSize: 12, fontWeight: "800", color: "#6B7280" },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ECECEC",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#111827",
  },
  previewWrap: {
    height: 220,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#ECECEC",
    backgroundColor: "#fff",
  },
  preview: { width: "100%", height: "100%" },
  row: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ECECEC",
  },
  chipActive: { backgroundColor: "#111827", borderColor: "#111827" },
  chipText: { fontSize: 12, fontWeight: "700", color: "#111827" },
  chipTextActive: { color: "#fff" },
  button: {
    marginTop: 8,
    backgroundColor: "#111827",
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 14, fontWeight: "800" },
});
