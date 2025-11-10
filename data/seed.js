require('dotenv').config({ path: '.env.local' });
const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Please define the MONGODB_URI environment variable in .env.local');
  process.exit(1);
}

// Define Product schema (matching models/Product.js)
const ProductSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String,
      required: true,
    },
    stock: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: 'Stock must be an integer value.',
      },
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

const sampleProducts = [
  // Electronics
  { title: 'Wireless Bluetooth Headphones', description: 'Premium noise-cancelling wireless headphones with 30-hour battery life and crystal-clear sound quality. Perfect for music lovers and professionals.', price: 129.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop', stock: 25 },
  { title: 'Smart Watch Pro', description: 'Feature-rich smartwatch with heart rate monitor, GPS tracking, and 7-day battery life. Water-resistant and compatible with iOS and Android.', price: 249.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop', stock: 15 },
  { title: 'Wireless Mouse', description: 'Ergonomic wireless mouse with precision tracking, long battery life, and silent clicks. Compatible with Windows, Mac, and Linux.', price: 24.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop', stock: 45 },
  { title: 'Mechanical Keyboard RGB', description: 'Premium mechanical keyboard with RGB backlighting, Cherry MX switches, and programmable keys. Perfect for gaming and typing.', price: 149.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop', stock: 30 },
  { title: 'USB-C Hub 8-in-1', description: 'Multi-port USB-C hub with HDMI, USB 3.0, SD card reader, and power delivery. Compatible with MacBook, iPad, and Windows laptops.', price: 49.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=500&h=500&fit=crop', stock: 40 },
  { title: 'Wireless Charging Pad', description: 'Fast wireless charging pad compatible with Qi-enabled devices. Sleek design with LED indicator and overcharge protection.', price: 29.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop', stock: 50 },
  { title: 'Bluetooth Speaker Portable', description: 'Waterproof portable Bluetooth speaker with 360-degree sound, 20-hour battery, and built-in microphone for hands-free calls.', price: 79.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop', stock: 35 },
  { title: '4K Webcam HD', description: 'Ultra HD 4K webcam with auto-focus, built-in microphone, and privacy shutter. Perfect for video calls and streaming.', price: 99.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1587825147138-346237046639?w=500&h=500&fit=crop', stock: 20 },
  { title: 'Tablet Stand Adjustable', description: 'Ergonomic tablet stand with adjustable angles, aluminum construction, and foldable design. Compatible with all tablets.', price: 34.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop', stock: 42 },
  { title: 'Power Bank 20000mAh', description: 'High-capacity power bank with fast charging, dual USB ports, and LED display. Charges multiple devices simultaneously.', price: 39.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop', stock: 38 },
  
  // Clothing
  { title: 'Organic Cotton T-Shirt', description: 'Comfortable and sustainable organic cotton t-shirt. Available in multiple colors, perfect for everyday wear. Made with eco-friendly materials.', price: 29.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop', stock: 50 },
  { title: 'Denim Jacket Classic', description: 'Classic denim jacket with modern fit, premium cotton fabric, and versatile styling. Perfect for layering in any season.', price: 89.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1551028719-00167b16eacf?w=500&h=500&fit=crop', stock: 28 },
  { title: 'Hoodie Premium', description: 'Soft premium hoodie with kangaroo pocket, drawstring hood, and ribbed cuffs. Available in multiple colors and sizes.', price: 59.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=500&fit=crop', stock: 35 },
  { title: 'Slim Fit Jeans', description: 'Modern slim-fit jeans with stretch fabric, comfortable waistband, and durable construction. Perfect for casual and smart-casual wear.', price: 69.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=500&fit=crop', stock: 40 },
  { title: 'Polo Shirt Classic', description: 'Classic polo shirt with pique fabric, three-button placket, and embroidered logo. Perfect for business casual or weekend wear.', price: 44.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1521223890153-d3e5c8b8e1c0?w=500&h=500&fit=crop', stock: 45 },
  { title: 'Winter Coat Warm', description: 'Insulated winter coat with water-resistant shell, faux fur hood, and multiple pockets. Keeps you warm in cold weather.', price: 149.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500&h=500&fit=crop', stock: 22 },
  { title: 'Athletic Shorts', description: 'Breathable athletic shorts with moisture-wicking fabric, elastic waistband, and side pockets. Perfect for workouts and sports.', price: 34.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1591195853828-11b59e3b3c02?w=500&h=500&fit=crop', stock: 48 },
  { title: 'Dress Shirt Formal', description: 'Classic formal dress shirt with non-iron fabric, button-down collar, and French cuffs. Perfect for business and formal occasions.', price: 54.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1594938291221-94f18a0001f2?w=500&h=500&fit=crop', stock: 32 },
  
  // Footwear
  { title: 'Running Shoes', description: 'Lightweight running shoes with advanced cushioning technology. Designed for comfort and performance during long-distance runs.', price: 89.99, category: 'Footwear', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop', stock: 30 },
  { title: 'Casual Sneakers', description: 'Versatile casual sneakers with comfortable insoles, breathable mesh upper, and durable rubber outsole. Perfect for everyday wear.', price: 64.99, category: 'Footwear', image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500&h=500&fit=crop', stock: 35 },
  { title: 'Leather Boots', description: 'Premium leather boots with cushioned insoles, waterproof construction, and slip-resistant sole. Perfect for outdoor activities.', price: 129.99, category: 'Footwear', image: 'https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=500&h=500&fit=crop', stock: 25 },
  { title: 'Sandals Comfort', description: 'Comfortable sandals with arch support, adjustable straps, and cushioned footbed. Perfect for summer and beach activities.', price: 39.99, category: 'Footwear', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&h=500&fit=crop', stock: 42 },
  { title: 'Dress Shoes Classic', description: 'Classic leather dress shoes with polished finish, comfortable fit, and durable construction. Perfect for formal occasions.', price: 119.99, category: 'Footwear', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500&h=500&fit=crop', stock: 20 },
  { title: 'Hiking Boots', description: 'Durable hiking boots with ankle support, waterproof membrane, and aggressive tread pattern. Perfect for trails and outdoor adventures.', price: 149.99, category: 'Footwear', image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500&h=500&fit=crop', stock: 18 },
  
  // Accessories
  { title: 'Laptop Stand', description: 'Ergonomic aluminum laptop stand that improves posture and workspace organization. Adjustable height and angle for maximum comfort.', price: 49.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop', stock: 40 },
  { title: 'Backpack Traveler', description: 'Durable travel backpack with multiple compartments, USB charging port, and water-resistant material. Perfect for daily commute and travel.', price: 59.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop', stock: 28 },
  { title: 'Leather Wallet', description: 'Premium leather wallet with RFID blocking, multiple card slots, and cash compartment. Slim design fits comfortably in pocket.', price: 44.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&h=500&fit=crop', stock: 38 },
  { title: 'Sunglasses Aviator', description: 'Classic aviator sunglasses with UV400 protection, polarized lenses, and lightweight frame. Perfect for sunny days and driving.', price: 79.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&h=500&fit=crop', stock: 30 },
  { title: 'Watch Classic', description: 'Elegant classic watch with leather strap, quartz movement, and water resistance. Perfect for business and casual wear.', price: 99.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop', stock: 25 },
  { title: 'Belt Leather', description: 'Genuine leather belt with classic buckle, adjustable sizing, and durable construction. Available in multiple colors.', price: 34.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1624222247344-550fb60583fd?w=500&h=500&fit=crop', stock: 45 },
  { title: 'Phone Case Protective', description: 'Rugged protective phone case with shock absorption, raised edges, and wireless charging compatible. Available for all major models.', price: 24.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&h=500&fit=crop', stock: 55 },
  { title: 'Laptop Bag', description: 'Professional laptop bag with padded compartment, multiple pockets, and shoulder strap. Fits laptops up to 15.6 inches.', price: 69.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop', stock: 32 },
  
  // Home & Kitchen
  { title: 'Coffee Maker Deluxe', description: 'Programmable coffee maker with thermal carafe, 12-cup capacity, and auto-shutoff feature. Brews perfect coffee every time.', price: 79.99, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1517668808824-8c5332630a55?w=500&h=500&fit=crop', stock: 20 },
  { title: 'Desk Lamp LED', description: 'Modern LED desk lamp with adjustable brightness and color temperature. USB charging port and touch control for convenience.', price: 39.99, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop', stock: 22 },
  { title: 'Air Fryer Digital', description: 'Digital air fryer with large capacity, multiple cooking presets, and easy-clean basket. Healthier cooking with less oil.', price: 89.99, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=500&h=500&fit=crop', stock: 18 },
  { title: 'Blender Professional', description: 'High-powered professional blender with multiple speed settings, glass pitcher, and easy-clean design. Perfect for smoothies and soups.', price: 119.99, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1574271144713-866e0695df5a?w=500&h=500&fit=crop', stock: 15 },
  { title: 'Cookware Set Non-Stick', description: 'Complete non-stick cookware set with 10 pieces, heat-resistant handles, and dishwasher-safe design. Perfect for everyday cooking.', price: 149.99, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=500&h=500&fit=crop', stock: 12 },
  { title: 'Dinnerware Set Ceramic', description: 'Elegant ceramic dinnerware set for 4 with plates, bowls, and mugs. Dishwasher and microwave safe.', price: 79.99, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop', stock: 25 },
  { title: 'Bedding Set Luxury', description: 'Luxury bedding set with 100% cotton sheets, duvet cover, and pillowcases. Available in multiple colors and sizes.', price: 89.99, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1584100936595-360a5eb8e853?w=500&h=500&fit=crop', stock: 20 },
  { title: 'Throw Pillows Set', description: 'Decorative throw pillows set with premium fabric, various patterns, and comfortable filling. Perfect for home decoration.', price: 49.99, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1584100936595-360a5eb8e853?w=500&h=500&fit=crop', stock: 35 },
  
  // Sports & Fitness
  { title: 'Yoga Mat Premium', description: 'Non-slip yoga mat with extra cushioning for joint protection. Eco-friendly material, easy to clean, and comes with carrying strap.', price: 34.99, category: 'Sports & Fitness', image: 'https://images.unsplash.com/photo-1601925260368-ae2f83d34b28?w=500&h=500&fit=crop', stock: 35 },
  { title: 'Dumbbells Adjustable', description: 'Adjustable dumbbells with quick-change weight system, ergonomic handles, and compact design. Perfect for home workouts.', price: 199.99, category: 'Sports & Fitness', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop', stock: 15 },
  { title: 'Resistance Bands Set', description: 'Complete resistance bands set with multiple resistance levels, door anchor, and exercise guide. Perfect for strength training.', price: 29.99, category: 'Sports & Fitness', image: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=500&h=500&fit=crop', stock: 42 },
  { title: 'Fitness Tracker', description: 'Advanced fitness tracker with heart rate monitor, step counter, sleep tracking, and smartphone sync. Water-resistant design.', price: 79.99, category: 'Sports & Fitness', image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&h=500&fit=crop', stock: 28 },
  { title: 'Water Bottle Insulated', description: 'Stainless steel insulated water bottle that keeps drinks cold for 24 hours or hot for 12 hours. Leak-proof and BPA-free.', price: 24.99, category: 'Sports & Fitness', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=500&fit=crop', stock: 50 },
  { title: 'Jump Rope Professional', description: 'Professional jump rope with adjustable length, weighted handles, and smooth ball bearings. Perfect for cardio workouts.', price: 19.99, category: 'Sports & Fitness', image: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=500&h=500&fit=crop', stock: 48 },
  { title: 'Exercise Ball', description: 'Anti-burst exercise ball with pump included, multiple sizes available, and textured surface for better grip. Perfect for core workouts.', price: 34.99, category: 'Sports & Fitness', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop', stock: 30 },
  { title: 'Foam Roller', description: 'High-density foam roller for muscle recovery and flexibility. Textured surface for deep tissue massage and improved circulation.', price: 24.99, category: 'Sports & Fitness', image: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=500&h=500&fit=crop', stock: 38 },
  
  // Books & Media
  { title: 'E-Reader Premium', description: 'High-resolution e-reader with adjustable backlight, weeks of battery life, and access to millions of books. Perfect for reading enthusiasts.', price: 129.99, category: 'Books & Media', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&h=500&fit=crop', stock: 22 },
  { title: 'Noise Cancelling Earbuds', description: 'True wireless earbuds with active noise cancellation, 8-hour battery, and charging case. Perfect for commutes and workouts.', price: 149.99, category: 'Books & Media', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop', stock: 30 },
  { title: 'Gaming Headset', description: 'Professional gaming headset with 7.1 surround sound, noise-cancelling microphone, and RGB lighting. Compatible with PC, PS5, and Xbox.', price: 99.99, category: 'Books & Media', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop', stock: 25 },
  
  // Beauty & Personal Care
  { title: 'Skincare Set Complete', description: 'Complete skincare set with cleanser, toner, moisturizer, and serum. Formulated for all skin types with natural ingredients.', price: 79.99, category: 'Beauty & Personal Care', image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500&h=500&fit=crop', stock: 28 },
  { title: 'Electric Toothbrush', description: 'Advanced electric toothbrush with multiple cleaning modes, timer, and replaceable brush heads. Promotes better oral health.', price: 59.99, category: 'Beauty & Personal Care', image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c10?w=500&h=500&fit=crop', stock: 35 },
  { title: 'Hair Dryer Professional', description: 'Professional hair dryer with ionic technology, multiple heat settings, and concentrator nozzle. Faster drying with less damage.', price: 69.99, category: 'Beauty & Personal Care', image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&h=500&fit=crop', stock: 30 },
  
  // Toys & Games
  { title: 'Board Game Collection', description: 'Classic board game collection with 5 popular games, high-quality components, and family-friendly gameplay. Perfect for game nights.', price: 49.99, category: 'Toys & Games', image: 'https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=500&h=500&fit=crop', stock: 20 },
  { title: 'Puzzle Set 1000 Pieces', description: 'Premium 1000-piece jigsaw puzzle with vibrant colors, sturdy pieces, and beautiful artwork. Perfect for relaxation and focus.', price: 19.99, category: 'Toys & Games', image: 'https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=500&h=500&fit=crop', stock: 32 },
];

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI, {
      maxPoolSize: 5,
      minPoolSize: 0,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 30000,
      maxIdleTimeMS: 10000,
      bufferCommands: false,
    });

    console.log('Connected to MongoDB');

    // Clear existing products (optional - comment out if you want to keep existing data)
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert sample products
    const insertedProducts = await Product.insertMany(sampleProducts);
    console.log(`Successfully inserted ${insertedProducts.length} products`);

    // Display inserted products
    insertedProducts.forEach((product) => {
      console.log(`- ${product.title} ($${product.price})`);
    });

    await mongoose.connection.close();
    console.log('Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    await mongoose.connection.close();
    process.exit(1);
  }
}

seedDatabase();
