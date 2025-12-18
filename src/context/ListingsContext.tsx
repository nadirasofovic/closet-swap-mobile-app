import React, { createContext, useContext, useMemo, useState } from "react";
import { Listing } from "../types/listing";
import { mockListings } from "../data/mockListings";

type ListingsContextValue = {
  listings: Listing[];
  addListing: (listing: Omit<Listing, "id">) => void;
  getById: (id: string) => Listing | undefined;
};

const ListingsContext = createContext<ListingsContextValue | null>(null);

export function ListingsProvider({ children }: { children: React.ReactNode }) {
  const [listings, setListings] = useState<Listing[]>(mockListings);

  const value = useMemo<ListingsContextValue>(() => {
    const addListing = (listing: Omit<Listing, "id">) => {
      const id = Date.now().toString();
      setListings((prev) => [{ id, ...listing }, ...prev]);
    };

    const getById = (id: string) => listings.find((x) => x.id === id);

    return { listings, addListing, getById };
  }, [listings]);

  return <ListingsContext.Provider value={value}>{children}</ListingsContext.Provider>;
}

export function useListings() {
  const ctx = useContext(ListingsContext);
  if (!ctx) throw new Error("useListings must be used within ListingsProvider");
  return ctx;
}
