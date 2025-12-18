import React, { useState } from "react";
import { Alert, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useListings } from "../context/ListingsContext";
import { ListingCondition } from "../types/listing";
import { useNavigation } from "@react-navigation/native";

const CONDITIONS: ListingCondition[] = ["New", "Like New", "Good", "Fair"];

export function SellScreen() {
  const { addListing } = useListings();
  const navigation = useNavigation();

  const [title, setTitle] = useState("");
  const [brand, setBrand] = useState("");
  const [size, setSize] = useState("");
  const [priceKM, setPriceKM] = useState("");
  const [location, setLocation] = useState("");
  const [condition, setCondition] = useState<ListingCondition>("Good");
  const [imageUrl, setImageUrl] = useState("https://picsum.photos/seed/new/600/600");

  const submit = () => {
    if (!title.trim() || !brand.trim() || !size.trim() || !priceKM.trim() || !location.trim()) {
      Alert.alert("Missing fields", "Popuni title, brand, size, price i location.");
      return;
    }

    const price = Number(priceKM);
    if (Number.isNaN(price) || price <= 0) {
      Alert.alert("Invalid price", "Cijena mora biti broj veći od 0.");
      return;
    }

    addListing({
      title: title.trim(),
      brand: brand.trim(),
      size: size.trim(),
      priceKM: price,
      location: location.trim(),
      condition,
      imageUrl: imageUrl.trim() || "https://picsum.photos/seed/new/600/600",
    });

    Alert.alert("Posted", "Oglas je dodan!");
    // prebacimo usera na Browse tab
    navigation.navigate("Browse" as never);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.h1}>Sell</Text>

        <Field label="Title" value={title} onChangeText={setTitle} placeholder="npr. Zara kaput" />
        <Field label="Brand" value={brand} onChangeText={setBrand} placeholder="npr. Zara" />
        <Field label="Size" value={size} onChangeText={setSize} placeholder="npr. M / 38 / One size" />
        <Field label="Price (KM)" value={priceKM} onChangeText={setPriceKM} placeholder="npr. 50" keyboardType="numeric" />
        <Field label="Location" value={location} onChangeText={setLocation} placeholder="npr. Sarajevo" />
        <Field label="Image URL" value={imageUrl} onChangeText={setImageUrl} placeholder="https://..." />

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

        <Pressable onPress={submit} style={({ pressed }) => [styles.button, pressed && { opacity: 0.9 }]}>
          <Text style={styles.buttonText}>Post listing</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function Field(props: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  keyboardType?: "default" | "numeric";
}) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={styles.label}>{props.label}</Text>
      <TextInput
        value={props.value}
        onChangeText={props.onChangeText}
        placeholder={props.placeholder}
        placeholderTextColor="#9CA3AF"
        keyboardType={props.keyboardType ?? "default"}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F6F7FB" },
  container: { padding: 16, gap: 12, paddingBottom: 30 },
  h1: { fontSize: 22, fontWeight: "900", color: "#111827", marginBottom: 6 },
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
