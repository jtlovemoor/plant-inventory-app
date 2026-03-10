import { Client } from "pg";
import "dotenv/config";
const DB_URL = process.env.DB_URL;

const SQL = `
CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR ( 255 ) NOT NULL UNIQUE,
  description TEXT
);

CREATE TABLE IF NOT EXISTS plants (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR ( 255 ) NOT NULL UNIQUE,
  category_id INTEGER NOT NULL,
  description TEXT,
  water_frequency VARCHAR ( 255 ),
  light_requirement VARCHAR ( 255 ),
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS inventory (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  plant_id INTEGER NOT NULL UNIQUE,
  quantity_on_hand INTEGER NOT NULL DEFAULT 0 CHECK (quantity_on_hand >= 0),
  reorder_level INTEGER NOT NULL DEFAULT 10 CHECK (reorder_level > 0),
  price_per_unit DECIMAL(10, 2) NOT NULL CHECK (price_per_unit > 0),
  last_restocked TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (plant_id) 
  REFERENCES plants(id) 
  ON DELETE CASCADE
);

INSERT INTO categories (name, description)
VALUES
('Succulent', 'Drought-tolerant plants with fleshy leaves and stems'),
('Tropical', 'Warm-climate plants with lush foliage'),
('Flowering', 'Plants grown primarily for their colorful blooms'),
('Herbs', 'Culinary and medicinal plants'),
('Cacti', 'Desert plants with spines and minimal water needs')
ON CONFLICT (name) DO NOTHING;

INSERT INTO plants (name, category_id, description, water_frequency, light_requirement)
VALUES
('Aloe Vera', 1, 'Gel-filled succulent used for medicinal purposes', 'Weekly', 'Bright indirect light'),
('Jade Plant', 1, 'Sturdy succulent with thick green leaves', 'Bi-weekly', 'Bright indirect light'),
('Echeveria', 1, 'Rosette-shaped succulent with colorful leaves', 'Weekly', 'Full sun'),
('Monstera Deliciosa', 2, 'Large tropical plant with split leaves', 'Weekly', 'Bright indirect light'),
('Birds of Paradise', 2, 'Exotic tropical flower with orange and blue petals', 'Twice weekly', 'Full sun'),
('Passion Flower', 2, 'Climbing tropical with intricate, unusual blooms', 'Twice weekly', 'Full sun'),
('Rose', 3, 'Classic ornamental flower available in many colors', 'Daily', 'Full sun'),
('Sunflower', 3, 'Large bright yellow flowering plant', 'Twice weekly', 'Full sun'),
('Tulip', 3, 'Spring-blooming flower with cup-shaped petals', 'Twice weekly', 'Full sun'),
('Mint', 4, 'Aromatic herb used in cooking and beverages', 'Daily', 'Partial shade'),
('Basil', 4, 'Culinary herb essential in Italian cuisine', 'Twice weekly', 'Full sun'),
('Oregano', 4, 'Mediterranean herb used in cooking', 'Weekly', 'Full sun'),
('Prickly Pear Cactus', 5, 'Edible cactus with flat stem segments', 'Bi-weekly', 'Full sun'),
('Barrel Cactus', 5, 'Round desert cactus with yellow spines', 'Monthly', 'Full sun'),
('Saguaro', 5, 'Tall iconic desert cactus with arm-like branches', 'Monthly', 'Full sun'),
('String of Pearls', 1, 'Trailing succulent with bead-like leaves', 'Weekly', 'Bright indirect light'),
('Haworthia', 1, 'Small low-maintenance succulent with geometric patterns', 'Weekly', 'Bright indirect light'),
('Ghost Plant', 1, 'Pale gray-blue succulent with delicate rosettes', 'Bi-weekly', 'Full sun'),
('Ficus Elastica', 2, 'Large tropical plant with dark glossy leaves', 'Twice weekly', 'Bright indirect light'),
('Anthurium', 2, 'Tropical plant with heart-shaped waxy flowers', 'Twice weekly', 'Bright indirect light'),
('Calathea', 2, 'Tropical plant with stunning patterned foliage', 'Twice weekly', 'Partial shade'),
('Orchid', 3, 'Exotic flowering plant with intricate blooms', 'Twice weekly', 'Bright indirect light'),
('Daisy', 3, 'Classic cheerful flower with white and yellow petals', 'Twice weekly', 'Full sun'),
('Peony', 3, 'Lush flowering plant with full, fragrant blooms', 'Twice weekly', 'Full sun'),
('Sage', 4, 'Aromatic herb used in cooking and herbal tea', 'Weekly', 'Full sun'),
('Rosemary', 4, 'Mediterranean herb with needle-like leaves', 'Weekly', 'Full sun'),
('Thyme', 4, 'Small culinary herb used in soups and stews', 'Weekly', 'Full sun'),
('Opuntia', 5, 'Flat-padded cactus with bright flowers', 'Monthly', 'Full sun'),
('Hedgehog Cactus', 5, 'Small clustering cactus with colorful spines', 'Bi-weekly', 'Full sun'),
('Golden Barrel Cactus', 5, 'Spherical golden cactus specimen', 'Monthly', 'Full sun'),
('Sedum', 1, 'Creeping succulent with star-shaped flowers', 'Weekly', 'Full sun'),
('Sempervivum', 1, 'Hen and chicks succulent forming dense mats', 'Bi-weekly', 'Full sun')
ON CONFLICT DO NOTHING;

INSERT INTO inventory (plant_id, quantity_on_hand, reorder_level, price_per_unit)
VALUES
(1, 15, 10, 12.99),
(2, 8, 10, 18.50),
(3, 22, 15, 9.99),
(4, 5, 5, 35.00),
(5, 3, 5, 45.99),
(6, 4, 5, 28.75),
(7, 12, 20, 15.99),
(8, 18, 15, 11.99),
(9, 25, 20, 8.99),
(10, 40, 30, 4.99),
(11, 35, 25, 5.49),
(12, 30, 25, 5.99),
(13, 10, 8, 22.00),
(14, 7, 8, 25.50),
(15, 6, 5, 55.00),
(16, 20, 15, 14.99),
(17, 18, 12, 16.50),
(18, 16, 10, 13.75),
(19, 9, 8, 32.00),
(20, 11, 10, 19.99),
(21, 14, 12, 21.50),
(22, 8, 10, 24.99),
(23, 10, 8, 18.75),
(24, 12, 10, 17.50),
(25, 28, 20, 6.49),
(26, 25, 20, 6.99),
(27, 30, 25, 5.79),
(28, 9, 8, 23.00),
(29, 6, 6, 27.50),
(30, 8, 8, 18.99),
(31, 24, 18, 10.99),
(32, 19, 15, 12.49)
ON CONFLICT (plant_id) DO NOTHING`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: DB_URL,
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
