import pool from "./pool.js";

// ==================== CATEGORIES ====================

// CREATE
const createCategory = async (name, description = null) => {
  try {
    const result = await pool.query(
      "INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING *",
      [name, description],
    );
    return result.rows[0];
  } catch (error) {
    throw new Error(`Failed to create category: ${error.message}`);
  }
};

// READ (all)
const getAllCategories = async () => {
  try {
    const result = await pool.query("SELECT * FROM categories ORDER BY name");
    return result.rows;
  } catch (error) {
    throw new Error(`Failed to fetch categories: ${error.message}`);
  }
};

// READ (single)
const getCategoryById = async (id) => {
  try {
    const result = await pool.query("SELECT * FROM categories WHERE id = $1", [
      id,
    ]);
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Failed to fetch category: ${error.message}`);
  }
};

// UPDATE
const updateCategory = async (id, name, description) => {
  try {
    const result = await pool.query(
      "UPDATE categories SET name = $1, description = $2 WHERE id = $3 RETURNING *",
      [name, description, id],
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Failed to update category: ${error.message}`);
  }
};

// DELETE
const deleteCategory = async (id) => {
  try {
    const result = await pool.query(
      "DELETE FROM categories WHERE id = $1 RETURNING *",
      [id],
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Failed to delete category: ${error.message}`);
  }
};

// ==================== PLANTS ====================

// CREATE
const createPlant = async (
  name,
  categoryId,
  description = null,
  waterFrequency = null,
  lightRequirement = null,
) => {
  try {
    const result = await pool.query(
      "INSERT INTO plants (name, category_id, description, water_frequency, light_requirement) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [name, categoryId, description, waterFrequency, lightRequirement],
    );
    return result.rows[0];
  } catch (error) {
    throw new Error(`Failed to create plant: ${error.message}`);
  }
};

// READ (all)
const getAllPlants = async () => {
  try {
    const result = await pool.query(
      `SELECT p.*, c.name as category_name FROM plants p 
       LEFT JOIN categories c ON p.category_id = c.id 
       ORDER BY p.name`,
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Failed to fetch plants: ${error.message}`);
  }
};

// READ (single)
const getPlantById = async (id) => {
  try {
    const result = await pool.query(
      `SELECT p.*, c.name as category_name FROM plants p 
       LEFT JOIN categories c ON p.category_id = c.id 
       WHERE p.id = $1`,
      [id],
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Failed to fetch plant: ${error.message}`);
  }
};

// READ (by category)
const getPlantsByCategory = async (categoryId) => {
  try {
    const result = await pool.query(
      `SELECT p.*, c.name as category_name FROM plants p 
       LEFT JOIN categories c ON p.category_id = c.id 
       WHERE p.category_id = $1 
       ORDER BY p.name`,
      [categoryId],
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Failed to fetch plants by category: ${error.message}`);
  }
};

// UPDATE
const updatePlant = async (
  id,
  name,
  categoryId,
  description,
  waterFrequency,
  lightRequirement,
) => {
  try {
    const result = await pool.query(
      `UPDATE plants 
       SET name = $1, category_id = $2, description = $3, water_frequency = $4, light_requirement = $5 
       WHERE id = $6 
       RETURNING *`,
      [name, categoryId, description, waterFrequency, lightRequirement, id],
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Failed to update plant: ${error.message}`);
  }
};

// DELETE
const deletePlant = async (id) => {
  try {
    const result = await pool.query(
      "DELETE FROM plants WHERE id = $1 RETURNING *",
      [id],
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Failed to delete plant: ${error.message}`);
  }
};

// ==================== INVENTORY ====================

// CREATE
const createInventoryItem = async (
  plantId,
  quantityOnHand,
  reorderLevel,
  pricePerUnit,
) => {
  try {
    const result = await pool.query(
      "INSERT INTO inventory (plant_id, quantity_on_hand, reorder_level, price_per_unit) VALUES ($1, $2, $3, $4) RETURNING *",
      [plantId, quantityOnHand, reorderLevel, pricePerUnit],
    );
    return result.rows[0];
  } catch (error) {
    throw new Error(`Failed to create inventory item: ${error.message}`);
  }
};

// READ (all)
const getAllInventory = async () => {
  try {
    const result = await pool.query(
      `SELECT i.*, p.name as plant_name FROM inventory i 
       JOIN plants p ON i.plant_id = p.id 
       ORDER BY p.name`,
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Failed to fetch inventory: ${error.message}`);
  }
};

// READ (single)
const getInventoryById = async (id) => {
  try {
    const result = await pool.query(
      `SELECT i.*, p.name as plant_name FROM inventory i 
       JOIN plants p ON i.plant_id = p.id 
       WHERE i.id = $1`,
      [id],
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Failed to fetch inventory item: ${error.message}`);
  }
};

// READ (by plant)
const getInventoryByPlantId = async (plantId) => {
  try {
    const result = await pool.query(
      `SELECT i.*, p.name as plant_name FROM inventory i 
       JOIN plants p ON i.plant_id = p.id 
       WHERE i.plant_id = $1`,
      [plantId],
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Failed to fetch inventory for plant: ${error.message}`);
  }
};

// READ (low stock items)
const getLowStockItems = async () => {
  try {
    const result = await pool.query(
      `SELECT i.*, p.name as plant_name FROM inventory i 
       JOIN plants p ON i.plant_id = p.id 
       WHERE i.quantity_on_hand <= i.reorder_level 
       ORDER BY i.quantity_on_hand ASC`,
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Failed to fetch low stock items: ${error.message}`);
  }
};

// UPDATE
const updateInventory = async (
  id,
  quantityOnHand,
  reorderLevel,
  pricePerUnit,
) => {
  try {
    const result = await pool.query(
      `UPDATE inventory 
       SET quantity_on_hand = $1, reorder_level = $2, price_per_unit = $3 
       WHERE id = $4 
       RETURNING *`,
      [quantityOnHand, reorderLevel, pricePerUnit, id],
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Failed to update inventory: ${error.message}`);
  }
};

// UPDATE (quantity only)
const updateInventoryQuantity = async (id, quantityOnHand) => {
  try {
    const result = await pool.query(
      `UPDATE inventory 
       SET quantity_on_hand = $1, last_restocked = CURRENT_TIMESTAMP 
       WHERE id = $2 
       RETURNING *`,
      [quantityOnHand, id],
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Failed to update inventory quantity: ${error.message}`);
  }
};

// UPDATE (restock)
const restockItem = async (id, additionalQuantity) => {
  try {
    const result = await pool.query(
      `UPDATE inventory 
       SET quantity_on_hand = quantity_on_hand + $1, last_restocked = CURRENT_TIMESTAMP 
       WHERE id = $2 
       RETURNING *`,
      [additionalQuantity, id],
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Failed to restock item: ${error.message}`);
  }
};

// UPDATE (sell)
const sellItem = async (id, quantitySold) => {
  try {
    const result = await pool.query(
      `UPDATE inventory 
       SET quantity_on_hand = quantity_on_hand - $1 
       WHERE id = $2 AND quantity_on_hand >= $1
       RETURNING *`,
      [quantitySold, id],
    );
    if (result.rows.length === 0) {
      throw new Error("Insufficient stock or item not found");
    }
    return result.rows[0];
  } catch (error) {
    throw new Error(`Failed to sell item: ${error.message}`);
  }
};

// DELETE
const deleteInventoryItem = async (id) => {
  try {
    const result = await pool.query(
      "DELETE FROM inventory WHERE id = $1 RETURNING *",
      [id],
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Failed to delete inventory item: ${error.message}`);
  }
};

// ==================== AGGREGATED QUERIES ====================

// Get complete plant info with inventory
const getPlantWithInventory = async (plantId) => {
  try {
    const result = await pool.query(
      `SELECT p.*, c.name as category_name, i.* 
       FROM plants p 
       LEFT JOIN categories c ON p.category_id = c.id 
       LEFT JOIN inventory i ON p.id = i.plant_id 
       WHERE p.id = $1`,
      [plantId],
    );
    return result.rows[0] || null;
  } catch (error) {
    throw new Error(`Failed to fetch plant with inventory: ${error.message}`);
  }
};

// Get all plants with inventory details
const getAllPlantsWithInventory = async () => {
  try {
    const result = await pool.query(
      `SELECT p.*, c.name as category_name, i.quantity_on_hand, i.reorder_level, i.price_per_unit, i.last_restocked, i.id as inventory_id
       FROM plants p 
       LEFT JOIN categories c ON p.category_id = c.id 
       LEFT JOIN inventory i ON p.id = i.plant_id 
       ORDER BY p.name`,
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Failed to fetch plants with inventory: ${error.message}`);
  }
};

// Get inventory summary/statistics
const getInventorySummary = async () => {
  try {
    const result = await pool.query(
      `SELECT 
        COUNT(DISTINCT i.id) as total_items,
        SUM(i.quantity_on_hand) as total_units,
        SUM(i.quantity_on_hand * i.price_per_unit) as total_value,
        COUNT(CASE WHEN i.quantity_on_hand <= i.reorder_level THEN 1 END) as low_stock_count
       FROM inventory i`,
    );
    return result.rows[0];
  } catch (error) {
    throw new Error(`Failed to fetch inventory summary: ${error.message}`);
  }
};
export default {
  // Categories
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
  // Plants
  createPlant,
  getAllPlants,
  getPlantById,
  getPlantsByCategory,
  updatePlant,
  deletePlant,
  // Inventory
  createInventoryItem,
  getAllInventory,
  getInventoryById,
  getInventoryByPlantId,
  getLowStockItems,
  updateInventory,
  updateInventoryQuantity,
  restockItem,
  sellItem,
  deleteInventoryItem,
  // Aggregated Queries
  getPlantWithInventory,
  getAllPlantsWithInventory,
  getInventorySummary,
};
