export type Category = "All" | "Dogs" | "Cats" | "Birds" | "Exotics";
export type Size = "Small" | "Medium" | "Large";
export type Gender = "Male" | "Female";

export interface Pet {
  id: string;
  name: string;
  breed: string;
  category: Category;
  age: string;
  price: number;
  image: string;
  description: string;
  size: Size;
  gender: Gender;
  vaccinated: boolean;
  traits: string[];
  shelter: string;
  rating: number; // For "Trusted Breeder/Shelter"
  featured?: boolean;
}

export const pets: Pet[] = [
  {
    id: "pet_001",
    name: "Max",
    breed: "Golden Retriever",
    category: "Dogs",
    age: "3 months",
    price: 850,
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=600&auto=format&fit=crop",
    description: "Max is an energetic and very playful Golden Retriever puppy. He loves running in the yard and fetching tennis balls. Looking for a loving family.",
    size: "Medium",
    gender: "Male",
    vaccinated: true,
    traits: ["Playful", "Loyal", "Energetic"],
    shelter: "Happy Tails Shelter",
    rating: 4.8,
    featured: true
  },
  {
    id: "pet_002",
    name: "Luna",
    breed: "British Shorthair",
    category: "Cats",
    age: "1.5 years",
    price: 450,
    image: "https://images.unsplash.com/photo-1513245543132-31f507417b26?q=80&w=600&auto=format&fit=crop",
    description: "Luna is a calm, independent cat who enjoys lounging in sunny spots. She is very affectionate on her own terms and fully litter-trained.",
    size: "Medium",
    gender: "Female",
    vaccinated: true,
    traits: ["Calm", "Independent", "Affectionate"],
    shelter: "Feline Friends Rescue",
    rating: 4.9,
    featured: true
  },
  {
    id: "pet_003",
    name: "Rio",
    breed: "Macaw Parrot",
    category: "Birds",
    age: "4 years",
    price: 1200,
    image: "https://images.unsplash.com/photo-1552728089-57169bb88e99?q=80&w=600&auto=format&fit=crop",
    description: "Rio is a highly intelligent Macaw. He already knows a few words and loves interacting with people. Needs a spacious environment.",
    size: "Large",
    gender: "Male",
    vaccinated: true,
    traits: ["Vocal", "Intelligent", "Social"],
    shelter: "Avian Sanctuary",
    rating: 4.7,
  },
  {
    id: "pet_004",
    name: "Bella",
    breed: "Shih Tzu",
    category: "Dogs",
    age: "2 years",
    price: 600,
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=600&auto=format&fit=crop",
    description: "Bella is a sweet and gentle companion dog. She loves cuddling on the couch and is great with kids and other pets.",
    size: "Small",
    gender: "Female",
    vaccinated: true,
    traits: ["Gentle", "Cuddly", "Good with kids"],
    shelter: "City Paws",
    rating: 4.5,
  },
  {
    id: "pet_005",
    name: "Draco",
    breed: "Bearded Dragon",
    category: "Exotics",
    age: "1 year",
    price: 150,
    image: "https://images.unsplash.com/photo-1596704017254-9b121068fb29?q=80&w=600&auto=format&fit=crop",
    description: "Draco is a docile reptile, easy to care for and perfect for beginners looking for an exotic pet. Eats a healthy diet of crickets and veggies.",
    size: "Small",
    gender: "Male",
    vaccinated: false,
    traits: ["Docile", "Quiet", "Easy care"],
    shelter: "Exotic Critter Care",
    rating: 4.6,
  },
  {
    id: "pet_006",
    name: "Milo",
    breed: "Maine Coon",
    category: "Cats",
    age: "6 months",
    price: 950,
    image: "https://images.unsplash.com/photo-1622273509172-e0fed2d049f7?q=80&w=600&auto=format&fit=crop",
    description: "Milo is a gentle giant in the making. He has beautiful tufted ears and a very playful, dog-like personality.",
    size: "Large",
    gender: "Male",
    vaccinated: true,
    traits: ["Dog-like", "Playful", "Fluffy"],
    shelter: "Premium Paws",
    rating: 5.0,
    featured: true
  },
];
