const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env.local') });
const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("❌ MONGODB_URI is totally undefined. Environment failed to load.");
  process.exit(1);
}

mongoose.connect(MONGODB_URI, {
  serverSelectionTimeoutMS: 5000,
})
.then(async () => {
  console.log('✅ Connected to MongoDB. Seeding lifestyle categories...');
  const db = mongoose.connection.db;

  const categories = [
    { name: "Lifestyle", slug: "lifestyle", description: "Everyday life, wellness, and health.", createdAt: new Date() },
    { name: "Personal Growth", slug: "personal-growth", description: "Self improvement and mindset.", createdAt: new Date() },
    { name: "Wealth", slug: "wealth", description: "Finance, investments, and wealth.", createdAt: new Date() },
    { name: "Tools", slug: "tools", description: "Software and tools recommendations.", createdAt: new Date() },
    { name: "Guides", slug: "guides", description: "How-to guides and tutorials.", createdAt: new Date() }
  ];

  const result = await db.collection('categories').insertMany(categories);
  console.log(`✅ Seeded ${result.insertedCount} categories successfully!`);

  mongoose.disconnect();
  process.exit(0);
})
.catch((err) => {
  console.error("❌ Connection failed", err);
  process.exit(1);
});
