export type CarCategory = "sports" | "suv" | "truck";

export interface Car {
  id: string;
  name: string;
  category: CarCategory;
  price: string;
  image: string;
  badge?: "New" | "Best Seller" | "Discount" | "Family Choice" | "Heavy Duty";
  bestSelling?: boolean;
  rating: number;
  popularity?: number;
  safetyScore?: number;
  durability?: number;
  fuelType?: string;
  transmission?: string;
  seating?: string;
  payloadCapacity?: string;
  driveType?: string;
  features?: string[];
}

const sportsImages = [
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600",
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600",
  "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600",
  "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600",
  "https://images.unsplash.com/photo-1542362567-b07e54358753?w=600",
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600",
  "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600",
  "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600",
  "https://images.unsplash.com/photo-1504215680853-026ed2a45def?w=600",
  "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600",
  "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600",
  "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=600",
];

const suvImages = [
  "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600",
  "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600",
  "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600",
  "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600",
  "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600",
  "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600",
  "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600",
  "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600",
  "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600",
  "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600",
  "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600",
  "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600",
];

const truckImages = [
  "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=600",
  "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600",
  "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600",
  "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600",
  "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600",
  "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600",
  "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=600",
  "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600",
  "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600",
  "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600",
  "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600",
  "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=600",
];

// Sports cars only – Lamborghini, Bugatti, Nissan GTR, etc.
const sportsCars: Car[] = [
  { id: "s1", name: "Lamborghini Huracán", category: "sports", price: "$261,274", image: sportsImages[0], badge: "New", rating: 5, popularity: 96, bestSelling: true, fuelType: "Petrol", transmission: "Automatic", features: ["Leather", "Carbon Fiber", "Sport Mode"] },
  { id: "s2", name: "Bugatti Veyron", category: "sports", price: "$1,700,000", image: sportsImages[1], badge: "Best Seller", rating: 5, popularity: 98, bestSelling: true, fuelType: "Petrol", transmission: "Automatic", features: ["Leather", "Track Mode"] },
  { id: "s3", name: "Bugatti Chiron", category: "sports", price: "$2,990,000", image: sportsImages[2], badge: "New", rating: 5, popularity: 99, fuelType: "Petrol", transmission: "Automatic", features: ["Carbon Fiber", "Leather", "Track Mode"] },
  { id: "s4", name: "Nissan GT-R", category: "sports", price: "$113,540", image: sportsImages[3], badge: "Best Seller", rating: 5, popularity: 92, bestSelling: true, fuelType: "Petrol", transmission: "Automatic", features: ["Leather", "Sunroof", "Sport Mode"] },
  { id: "s5", name: "Lamborghini Aventador", category: "sports", price: "$501,100", image: sportsImages[4], rating: 5, popularity: 94, fuelType: "Petrol", transmission: "Automatic", features: ["Carbon Fiber", "Track Mode"] },
  { id: "s6", name: "Nissan GT-R Nismo", category: "sports", price: "$215,000", image: sportsImages[5], badge: "New", rating: 5, popularity: 90, fuelType: "Petrol", transmission: "Manual", features: ["Carbon Fiber", "Sport Mode"] },
  { id: "s7", name: "Lamborghini Urus", category: "sports", price: "$230,000", image: sportsImages[6], rating: 5, popularity: 88, fuelType: "Petrol", transmission: "Automatic", features: ["Leather", "Sunroof"] },
  { id: "s8", name: "Bugatti Divo", category: "sports", price: "$5,800,000", image: sportsImages[7], badge: "New", rating: 5, popularity: 97, fuelType: "Petrol", transmission: "Automatic", features: ["Carbon Fiber", "Leather", "Track Mode"] },
  { id: "s9", name: "Nissan 370Z", category: "sports", price: "$35,000", image: sportsImages[8], rating: 4, popularity: 82, fuelType: "Petrol", transmission: "Manual", features: ["Sport Mode"] },
  { id: "s10", name: "Lamborghini Gallardo", category: "sports", price: "$200,000", image: sportsImages[9], rating: 5, popularity: 85, fuelType: "Petrol", transmission: "Automatic", features: ["Leather", "Track Mode"] },
  { id: "s11", name: "Porsche 911", category: "sports", price: "$120,000", image: sportsImages[10], badge: "Best Seller", rating: 5, popularity: 93, bestSelling: true, fuelType: "Petrol", transmission: "Automatic", features: ["Leather", "Sunroof", "Sport Mode"] },
  { id: "s12", name: "Ferrari F8 Tributo", category: "sports", price: "$280,000", image: sportsImages[11], badge: "New", rating: 5, popularity: 95, fuelType: "Petrol", transmission: "Automatic", features: ["Carbon Fiber", "Leather", "Track Mode"] },
];

// SUV cars only
const suvCars: Car[] = [
  { id: "u1", name: "SSA Summit X", category: "suv", price: "$65,000", image: suvImages[0], badge: "Family Choice", rating: 5, popularity: 85, bestSelling: true, safetyScore: 98, seating: "7 Seater", features: ["AWD", "Third Row", "Premium Sound"] },
  { id: "u2", name: "SSA Terra Elite", category: "suv", price: "$58,200", image: suvImages[1], badge: "New", rating: 4, popularity: 78, safetyScore: 95, seating: "5 Seater", features: ["Sunroof", "Leather"] },
  { id: "u3", name: "SSA Cruiser", category: "suv", price: "$62,000", image: suvImages[2], badge: "Best Seller", rating: 5, popularity: 87, bestSelling: true, safetyScore: 97, seating: "5 Seater", features: ["AWD", "Sunroof"] },
  { id: "u4", name: "SSA Voyager", category: "suv", price: "$59,800", image: suvImages[3], rating: 4, popularity: 80, safetyScore: 94, seating: "7 Seater", features: ["Third Row"] },
  { id: "u5", name: "SSA Pathfinder", category: "suv", price: "$67,400", image: suvImages[4], badge: "Family Choice", rating: 5, popularity: 88, safetyScore: 96, seating: "7 Seater", features: ["AWD", "Premium Sound"] },
  { id: "u6", name: "SSA Horizon", category: "suv", price: "$64,000", image: suvImages[5], badge: "New", rating: 5, popularity: 83, safetyScore: 95, seating: "5 Seater", features: ["AWD", "Leather"] },
  { id: "u7", name: "SSA Explorer", category: "suv", price: "$56,500", image: suvImages[6], rating: 4, popularity: 77, safetyScore: 93, seating: "5 Seater", features: ["Sunroof"] },
  { id: "u8", name: "SSA Atlas", category: "suv", price: "$70,200", image: suvImages[7], badge: "Family Choice", rating: 5, popularity: 86, safetyScore: 97, seating: "7 Seater", features: ["AWD", "Third Row", "Premium Sound"] },
  { id: "u9", name: "SSA Nomad", category: "suv", price: "$63,800", image: suvImages[8], rating: 4, popularity: 82, safetyScore: 94, seating: "5 Seater", features: ["AWD"] },
  { id: "u10", name: "SSA Frontier", category: "suv", price: "$61,200", image: suvImages[9], rating: 4, popularity: 81, safetyScore: 95, seating: "7 Seater", features: ["Third Row", "Sunroof"] },
  { id: "u11", name: "SSA Pinnacle", category: "suv", price: "$68,900", image: suvImages[10], badge: "Best Seller", rating: 5, popularity: 90, bestSelling: true, safetyScore: 98, seating: "7 Seater", features: ["AWD", "Premium Sound", "Leather"] },
  { id: "u12", name: "SSA Crest", category: "suv", price: "$55,400", image: suvImages[11], rating: 4, popularity: 76, safetyScore: 92, seating: "5 Seater", features: ["Sunroof"] },
];

// Trucks only
const truckCars: Car[] = [
  { id: "t1", name: "SSA Titan HD", category: "truck", price: "$72,000", image: truckImages[0], badge: "Heavy Duty", rating: 5, popularity: 90, bestSelling: true, durability: 96, payloadCapacity: "2,500 lbs", driveType: "4WD", features: ["Tow Package", "Bed Liner"] },
  { id: "t2", name: "SSA Ranger Workhorse", category: "truck", price: "$54,800", image: truckImages[1], badge: "Discount", rating: 4, popularity: 82, durability: 88, payloadCapacity: "1,800 lbs", driveType: "RWD", features: ["Utility Bed"] },
  { id: "t3", name: "SSA Hauler", category: "truck", price: "$68,500", image: truckImages[2], badge: "Heavy Duty", rating: 5, popularity: 84, bestSelling: true, durability: 92, payloadCapacity: "2,200 lbs", driveType: "4WD", features: ["Tow Package"] },
  { id: "t4", name: "SSA Forge", category: "truck", price: "$61,200", image: truckImages[3], rating: 4, popularity: 81, durability: 90, payloadCapacity: "2,000 lbs", driveType: "4WD", features: ["Bed Liner"] },
  { id: "t5", name: "SSA Brute", category: "truck", price: "$69,800", image: truckImages[4], badge: "Heavy Duty", rating: 5, popularity: 87, durability: 94, payloadCapacity: "2,400 lbs", driveType: "4WD", features: ["Tow Package", "Bed Liner"] },
  { id: "t6", name: "SSA Warden", category: "truck", price: "$66,400", image: truckImages[5], rating: 4, popularity: 83, durability: 89, payloadCapacity: "1,900 lbs", driveType: "RWD", features: ["Utility Bed"] },
  { id: "t7", name: "SSA Grizzly", category: "truck", price: "$75,600", image: truckImages[6], badge: "Heavy Duty", rating: 5, popularity: 91, bestSelling: true, durability: 95, payloadCapacity: "2,600 lbs", driveType: "4WD", features: ["Tow Package", "Bed Liner"] },
  { id: "t8", name: "SSA Ram", category: "truck", price: "$58,900", image: truckImages[7], badge: "Discount", rating: 4, popularity: 79, durability: 87, payloadCapacity: "1,700 lbs", driveType: "RWD", features: ["Utility Bed"] },
  { id: "t9", name: "SSA Boulder", category: "truck", price: "$73,500", image: truckImages[8], badge: "Heavy Duty", rating: 5, popularity: 88, durability: 93, payloadCapacity: "2,300 lbs", driveType: "4WD", features: ["Tow Package"] },
  { id: "t10", name: "SSA Steed", category: "truck", price: "$64,200", image: truckImages[9], rating: 4, popularity: 85, durability: 91, payloadCapacity: "2,100 lbs", driveType: "4WD", features: ["Bed Liner"] },
  { id: "t11", name: "SSA Tundra", category: "truck", price: "$77,800", image: truckImages[10], badge: "Heavy Duty", rating: 5, popularity: 92, bestSelling: true, durability: 97, payloadCapacity: "2,700 lbs", driveType: "4WD", features: ["Tow Package", "Bed Liner"] },
  { id: "t12", name: "SSA Longhorn", category: "truck", price: "$70,100", image: truckImages[11], rating: 5, popularity: 86, durability: 94, payloadCapacity: "2,350 lbs", driveType: "4WD", features: ["Tow Package", "Bed Liner"] },
];

export const cars: Car[] = [...sportsCars, ...suvCars, ...truckCars];

export function getCarsByCategory(cat: CarCategory): Car[] {
  if (cat === "sports") return [...sportsCars];
  if (cat === "suv") return [...suvCars];
  if (cat === "truck") return [...truckCars];
  return [];
}

export function getFeaturedCars(): Car[] {
  return [sportsCars[0], suvCars[0], truckCars[0]];
}

export function getBestSelling(): Car[] {
  return cars.filter((c) => c.bestSelling === true);
}
