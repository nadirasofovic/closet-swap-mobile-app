import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Listing } from "../types/listing";
import { mockListings } from "../data/mockListings";

const STORAGE_KEY = "closetswap:listings:v1";

type ListingsContextValue = {
  listings: Listing[];
  addListing: (listing: Omit<Listing, "id">) => void;
  setListings: React.Dispatch<React.SetStateAction<Listing[]>>;
};

const ListingsContext = createContext<ListingsContextValue | null>(null);

export function ListingsProvider({ children }: { children: React.ReactNode }) {
  const [listings, setListings] = useState<Listing[]>(mockListings);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Listing[];
          if (Array.isArray(parsed) && parsed.length > 0) setListings(parsed);
        }
      } catch (e) {
      } finally {
        setHydrated(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    (async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(listings));
      } catch (e) {
      }
    })();
  }, [hydrated, listings]);

  const value = useMemo<ListingsContextValue>(() => {
    const addListing = (listing: Omit<Listing, "id">) => {
      const id = Date.now().toString();
      setListings((prev) => [{ id, ...listing }, ...prev]);
    };

    return { listings, addListing, setListings };
  }, [listings]);

  return <ListingsContext.Provider value={value}>{children}</ListingsContext.Provider>;
}

export function useListings() {
  const ctx = useContext(ListingsContext);
  if (!ctx) throw new Error("useListings must be used within ListingsProvider");
  return ctx;
}
