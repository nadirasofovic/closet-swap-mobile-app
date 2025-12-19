import React, { useState } from "react";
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
import * as ImagePicker from "expo-image-picker";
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
  const [imageUri, setImageUri] = useState<string | null>(null);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission needed", "Moramo imati pristup galeriji.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
      allowsEditing: true,
      aspect: [1, 1],
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const submit = () => {
    if (!title.trim() || !brand.trim() || !size.trim() || !priceKM.trim() || !location.trim()) {
      Alert.alert("Missing fields", "Popuni sva obavezna polja.");
      return;
    }

    const price = Number(priceKM);
    if (Number.isNaN(price) || price <= 0) {
      Alert.alert("Invalid price", "Cijena mora biti broj veći od 0.");
      return;
    }

    addListing({
      ownerId: "me", 
      title: title.trim(),
      brand: brand.trim(),
      size: size.trim(),
      priceKM: price,
      location: location.trim(),
      condition,
      imageUrl: imageUri ?? "https://picsum.photos/seed/fallback/600/600",
    });

    Alert.alert("Posted", "Oglas je uspješno dodan!");
    navigation.navigate("Browse" as never);

    
    setTitle("");
    setBrand("");
    setSize("");
    setPriceKM("");
    setLocation("");
    setCondition("Good");
    setImageUri(null);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.h1}>Sell</Text>

        <Pressable onPress={pickImage} style={({ pressed }) => [styles.imagePicker, pressed && { opacity: 0.9 }]}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.imagePreview} />
          ) : (
            <Text style={styles.imagePlaceholder}>+ Add photo</Text>
          )}
        </Pressable>

        <Field label="Title" value={title} onChangeText={setTitle} placeholder="npr. Zara kaput" />
        <Field label="Brand" value={brand} onChangeText={setBrand} placeholder="npr. Zara" />
        <Field label="Size" value={size} onChangeText={setSize} placeholder="npr. M / 38 / One size" />
        <Field
          label="Price (KM)"
          value={priceKM}
          onChangeText={setPriceKM}
          keyboardType="numeric"
          placeholder="npr. 50"
        />
        <Field label="Location" value={location} onChangeText={setLocation} placeholder="npr. Sarajevo" />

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

  h1: { fontSize: 22, fontWeight: "900", color: "#111827" },

  imagePicker: {
    height: 220,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#ECECEC",
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  imagePreview: { width: "100%", height: "100%" },
  imagePlaceholder: { color: "#6B7280", fontWeight: "700" },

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
  buttonText: { color: "#fff", fontWeight: "800" },
});
