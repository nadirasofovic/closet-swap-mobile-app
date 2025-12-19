export type ListingCondition = "New" | "Like New" | "Good" | "Fair";

export type Listing = {
  id: string;
  title: string;
  brand: string;
  size: string;     
  priceKM: number;
  location: string; 
  condition: ListingCondition;
  imageUrl: string; 
  ownerId: string;
};
