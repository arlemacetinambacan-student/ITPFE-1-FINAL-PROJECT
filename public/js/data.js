/**
 * Sample student marketplace listings for DOrSU CampusMart (Activity 1).
 * Uses ES6+ exports and structuredClone() so callers never mutate seed data.
 */

const STORAGE_KEY = "campusmart_listings_v1";

export const SEED_LISTINGS = [
  {
    id: "cm-101",
    title: "Web Systems & Technologies Handbook (2nd Ed.)",
    category: "Textbooks",
    price: 350,
    condition: "Like New",
    pickupLocation: "University Library Lobby",
    pickupDate: "2026-12-20",
    postedDate: "2026-12-14",
    sellerName: "Camille Reyes",
    sellerDepartment: "BSIT 3A",
    image: "./assets/images/item-textbook.webp",
    imageAlt: "Web Systems Handbook textbook cover illustration",
    description:
      "Clean copy used for one semester with no torn pages or ink highlights. Includes printed HTML/CSS cheat sheets tucked inside.",
  },
  {
    id: "cm-102",
    title: "Casio FX-991EX ClassWiz Scientific Calculator",
    category: "Gadgets",
    price: 950,
    condition: "Good",
    pickupLocation: "FCET Building Entrance",
    pickupDate: "2026-12-21",
    postedDate: "2026-12-15",
    sellerName: "Marco Villanueva",
    sellerDepartment: "BSCE 4B",
    image: "./assets/images/item-calculator.webp",
    imageAlt: "Casio FX-991EX ClassWiz scientific calculator illustration",
    description:
      "Original ClassWiz scientific calculator with protective slide cover and fresh solar/button battery. Ideal for math and engineering exams.",
  },
  {
    id: "cm-103",
    title: "DOrSU PE Uniform Set (Medium)",
    category: "Uniforms",
    price: 280,
    condition: "Good",
    pickupLocation: "DOrSU Main Gate",
    pickupDate: "2026-12-19",
    postedDate: "2026-12-13",
    sellerName: "Jessa Mae Cruz",
    sellerDepartment: "BSBA 3C",
    image: "./assets/images/item-uniform.webp",
    imageAlt: "DOrSU physical education uniform set illustration",
    description:
      "Complete top and jogging pants in Medium size. Freshly washed, breathable fabric, no stains or loose stitches.",
  },
  {
    id: "cm-104",
    title: "USB-C Rechargeable LED Study Desk Lamp",
    category: "Dorm Gear",
    price: 420,
    condition: "Like New",
    pickupLocation: "Student Center",
    pickupDate: "2026-12-22",
    postedDate: "2026-12-15",
    sellerName: "Paolo Dizon",
    sellerDepartment: "BSIT 2B",
    image: "./assets/images/item-lamp.webp",
    imageAlt: "Rechargeable LED study desk lamp illustration",
    description:
      "Foldable study lamp with warm, neutral, and daylight modes. Holds up to 6 hours of battery during brownouts and includes USB-C cable.",
  },
  {
    id: "cm-105",
    title: "65% Compact Mechanical Keyboard (Brown Switches)",
    category: "Gadgets",
    price: 1450,
    condition: "Like New",
    pickupLocation: "FCET Building Entrance",
    pickupDate: "2026-12-23",
    postedDate: "2026-12-16",
    sellerName: "Nathaniel Santos",
    sellerDepartment: "BSCS 3A",
    image: "./assets/images/item-keyboard.webp",
    imageAlt: "Compact 65 percent mechanical keyboard illustration",
    description:
      "Tactile brown switches with detachable USB-C cable, original box, and extra keycap puller. Quiet enough for shared dorms.",
  },
  {
    id: "cm-106",
    title: "A3 Engineering Drawing Board & T-Square Kit",
    category: "Supplies",
    price: 650,
    condition: "Fair",
    pickupLocation: "DOrSU Main Gate",
    pickupDate: "2026-12-20",
    postedDate: "2026-12-12",
    sellerName: "Aira Mendoza",
    sellerDepartment: "BSCE 3A",
    image: "./assets/images/item-drawing-kit.webp",
    imageAlt: "A3 drawing board and T-square drafting kit illustration",
    description:
      "Includes A3 drafting board, 24-inch T-square, 30/60 and 45-degree triangles, and zippered canvas carry bag. Light surface scuffs only.",
  },
];

export const loadListings = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return structuredClone(SEED_LISTINGS);
    }
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : structuredClone(SEED_LISTINGS);
  } catch {
    return structuredClone(SEED_LISTINGS);
  }
};

export const findListingById = (id) =>
  loadListings().find((item) => item.id === id) ?? null;

export const saveListing = (listingData) => {
  const listings = loadListings();
  const existingIndex = listings.findIndex((item) => item.id === listingData.id);

  if (existingIndex >= 0) {
    const updated = { ...listings[existingIndex], ...listingData };
    const nextListings = listings.with(existingIndex, updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextListings));
    return updated;
  }

  const newListing = {
    ...listingData,
    id: `cm-${Date.now().toString().slice(-4)}`,
    postedDate: new Date().toISOString().slice(0, 10),
    sellerName: "Student Seller",
    sellerDepartment: "DOrSU Student",
    imageAlt: `${listingData.title} listing preview`,
  };
  const nextListings = [newListing, ...listings];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextListings));
  return newListing;
};
