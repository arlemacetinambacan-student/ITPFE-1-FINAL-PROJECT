/**
 * Async JSON-file-backed listings store (Activity 5).
 * Uses node:fs/promises with async/await; replaced by MySQL in Activity 6.
 */

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SEED_LISTINGS } from "../../public/js/data.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, "listings.json");

const ensureDataFile = async () => {
  try {
    await readFile(DATA_FILE, "utf8");
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
    await mkdir(__dirname, { recursive: true });
    await writeFile(DATA_FILE, JSON.stringify(SEED_LISTINGS, null, 2), "utf8");
  }
};

export const readAllListings = async () => {
  await ensureDataFile();
  const raw = await readFile(DATA_FILE, "utf8");
  return JSON.parse(raw);
};

export const writeAllListings = async (listings) => {
  await mkdir(__dirname, { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(listings, null, 2), "utf8");
};

export const findListing = async (id) => {
  const listings = await readAllListings();
  return listings.find((item) => item.id === id) ?? null;
};

export const createListingRecord = async (normalized) => {
  const listings = await readAllListings();
  const created = {
    ...normalized,
    id: `cm-${Date.now().toString().slice(-6)}`,
    postedDate: new Date().toISOString().slice(0, 10),
    sellerName: "Student Seller",
    sellerDepartment: "DOrSU Student",
    imageAlt: `${normalized.title} listing preview`,
  };
  const updatedList = [created, ...listings];
  await writeAllListings(updatedList);
  return created;
};

export const updateListingRecord = async (id, normalized) => {
  const listings = await readAllListings();
  const index = listings.findIndex((item) => item.id === id);
  if (index === -1) return null;

  const updated = {
    ...listings[index],
    ...normalized,
    id,
    imageAlt: `${normalized.title} listing preview`,
  };
  const nextListings = listings.with(index, updated);
  await writeAllListings(nextListings);
  return updated;
};

export const deleteListingRecord = async (id) => {
  const listings = await readAllListings();
  const exists = listings.some((item) => item.id === id);
  if (!exists) return false;

  const nextListings = listings.filter((item) => item.id !== id);
  await writeAllListings(nextListings);
  return true;
};
