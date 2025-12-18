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
    if (!title || !brand || !size || !priceKM || !location) {
      Alert.alert("Missing fields", "Popuni sva obavezna polja.");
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
      imageUrl: imageUri ?? "https://picsum.photos/seed/fallback/600/600",
    });

    Alert.alert("Posted", "Oglas je uspješno dodan!");
    navigation.navigate("Browse" as never);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.h1}>Sell</Text>

        <Pressable onPress={pickImage} style={styles.imagePicker}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.imagePreview} />
          ) : (
            <Text style={styles.imagePlaceholder}>+ Add photo</Text>
          )}
        </Pressable>

        <Field label="Title" value={title} onChangeText={setTitle} />
        <Field label="Brand" value={brand} onChangeText={setBrand} />
        <Field label="Size" value={size} onChangeText={setSize} />
        <Field
          label="Price (KM)"
          value={priceKM}
          onChangeText={setPriceKM}
          keyboardType="numeric"
        />
        <Field label="Location" value={location} onChangeText={setLocation} />

        <Text style={styles.label}>Condition</Text>
        <View style={styles.row}>
          {CONDITIONS.map((c) => {
            const active = c === condition;
            return (
              <Pressable
                key={c}
                onPress={() => setCondition(c)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {c}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable onPress={submit} style={styles.button}>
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
  container: { padding: 16, gap: 12 },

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
