const { MongoClient } = require('mongodb');
require('dotenv').config({ path: '.env.local' });

async function run() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("❌ MONGODB_URI is undefined.");
    process.exit(1);
  }

  console.log("Connecting securely using Native MongoDB Driver...");
  const client = new MongoClient(uri, {
    connectTimeoutMS: 30000,
  });

  try {
    await client.connect();
    console.log("✅ Deep connection established.");
    const db = client.db(); 

    const categories = [
      { name: "Lifestyle", slug: "lifestyle", description: "Everyday life, wellness, and health.", createdAt: new Date() },
      { name: "Personal Growth", slug: "personal-growth", description: "Self improvement and mindset.", createdAt: new Date() },
      { name: "Wealth", slug: "wealth", description: "Finance, investments, and wealth.", createdAt: new Date() },
      { name: "Tools", slug: "tools", description: "Software and tools recommendations.", createdAt: new Date() },
      { name: "Guides", slug: "guides", description: "How-to guides and tutorials.", createdAt: new Date() }
    ];

    // Deduplicate logic just in case
    const existingCount = await db.collection('categories').countDocuments();
    if (existingCount === 0) {
      const result = await db.collection('categories').insertMany(categories);
      console.log(`✅ Seeded ${result.insertedCount} lifestyle categories successfully!`);
    } else {
      console.log(`✅ Database already has ${existingCount} categories. Skipping seed.`);
    }

  } catch (err) {
    console.error("❌ Connection or Insertion failed:", err);
  } finally {
    await client.close();
    console.log("Connection gracefully closed.");
  }
}

run();
