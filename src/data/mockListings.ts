import { Listing } from "../types/listing";

export const mockListings: Listing[] = [
  {
    id: "1",
    title: "Zara kaput (crni)",
    brand: "Zara",
    size: "M",
    priceKM: 55,
    location: "Sarajevo",
    condition: "Good",
    imageUrl: "https://picsum.photos/seed/coat1/600/600",
  },
  {
    id: "2",
    title: "Nike patike Air",
    brand: "Nike",
    size: "38",
    priceKM: 80,
    location: "Mostar",
    condition: "Like New",
    imageUrl: "https://picsum.photos/seed/shoes1/600/600",
  },
  {
    id: "3",
    title: "Haljina za izlazak",
    brand: "Bershka",
    size: "S",
    priceKM: 35,
    location: "Tuzla",
    condition: "Good",
    imageUrl: "https://picsum.photos/seed/dress1/600/600",
  },
  {
    id: "4",
    title: "Džemper oversized",
    brand: "H&M",
    size: "One size",
    priceKM: 25,
    location: "Zenica",
    condition: "Fair",
    imageUrl: "https://picsum.photos/seed/sweater1/600/600",
  },
];
