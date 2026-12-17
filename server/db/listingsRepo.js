/**
 * MySQL Listings Repository (Activity 6).
 * Joins listings with users (owner_id -> users.id) using parameterized SQL queries.
 */

import { getPool } from "./connection.js";

const BASE_SELECT = `
  SELECT
    l.id,
    l.owner_id,
    l.title,
    l.category,
    l.price,
    l.item_condition,
    l.pickup_location,
    l.pickup_date,
    l.posted_date,
    l.image,
    l.image_alt,
    l.description,
    u.full_name AS seller_name,
    u.department AS seller_department,
    u.email AS seller_email
  FROM listings l
  INNER JOIN users u ON u.id = l.owner_id
`;

const mapListingRow = (row) => ({
  id: row.id,
  ownerId: row.owner_id,
  title: row.title,
  category: row.category,
  price: Number(row.price),
  condition: row.item_condition,
  pickupLocation: row.pickup_location,
  pickupDate: String(row.pickup_date).slice(0, 10),
  postedDate: String(row.posted_date).slice(0, 10),
  image: row.image,
  imageAlt: row.image_alt,
  description: row.description,
  sellerName: row.seller_name,
  sellerDepartment: row.seller_department,
  sellerEmail: row.seller_email,
});

export const findListings = async ({
  query = "",
  category = "all",
  maxPrice = null,
  page = null,
  limit = null,
} = {}) => {
  const conditions = [];
  const params = [];

  if (query) {
    const likeTerm = `%${query.toLowerCase()}%`;
    conditions.push(
      "(LOWER(l.title) LIKE ? OR LOWER(u.full_name) LIKE ? OR LOWER(l.pickup_location) LIKE ?)",
    );
    params.push(likeTerm, likeTerm, likeTerm);
  }

  if (category && category !== "all") {
    conditions.push("l.category = ?");
    params.push(category);
  }

  if (maxPrice !== null) {
    conditions.push("l.price <= ?");
    params.push(maxPrice);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const [countRows] = await getPool().execute(
    `SELECT COUNT(*) AS total
     FROM listings l
     INNER JOIN users u ON u.id = l.owner_id
     ${whereClause}`,
    params,
  );
  const totalCount = Number(countRows[0]?.total ?? 0);

  let paginationSql = "";
  const dataParams = [...params];
  if (Number.isInteger(page) && Number.isInteger(limit) && page >= 1 && limit >= 1) {
    const offset = (page - 1) * limit;
    paginationSql = `LIMIT ${limit} OFFSET ${offset}`;
  }

  const [rows] = await getPool().execute(
    `${BASE_SELECT} ${whereClause} ORDER BY l.created_at DESC, l.id DESC ${paginationSql}`,
    dataParams,
  );

  return {
    totalCount,
    items: rows.map(mapListingRow),
  };
};

export const findListingById = async (id) => {
  const [rows] = await getPool().execute(`${BASE_SELECT} WHERE l.id = ? LIMIT 1`, [id]);
  return rows[0] ? mapListingRow(rows[0]) : null;
};

export const createListing = async (normalized, ownerId) => {
  const id = `cm-${Date.now().toString().slice(-6)}`;
  const postedDate = new Date().toISOString().slice(0, 10);
  const imageAlt = `${normalized.title} listing preview`;

  await getPool().execute(
    `INSERT INTO listings (
       id, owner_id, title, category, price, item_condition,
       pickup_location, pickup_date, posted_date, image, image_alt, description
     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      ownerId,
      normalized.title,
      normalized.category,
      normalized.price,
      normalized.condition,
      normalized.pickupLocation,
      normalized.pickupDate,
      postedDate,
      normalized.image,
      imageAlt,
      normalized.description,
    ],
  );

  return findListingById(id);
};

export const updateListing = async (id, normalized) => {
  const imageAlt = `${normalized.title} listing preview`;
  const [result] = await getPool().execute(
    `UPDATE listings
     SET title = ?, category = ?, price = ?, item_condition = ?,
         pickup_location = ?, pickup_date = ?, image = ?, image_alt = ?, description = ?
     WHERE id = ?`,
    [
      normalized.title,
      normalized.category,
      normalized.price,
      normalized.condition,
      normalized.pickupLocation,
      normalized.pickupDate,
      normalized.image,
      imageAlt,
      normalized.description,
      id,
    ],
  );

  if (result.affectedRows === 0) return null;
  return findListingById(id);
};

export const deleteListing = async (id) => {
  const [result] = await getPool().execute("DELETE FROM listings WHERE id = ?", [id]);
  return result.affectedRows > 0;
};
