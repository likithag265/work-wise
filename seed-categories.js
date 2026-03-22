const mongoose = require("mongoose");
const dotenv = require("dotenv");
const { resolve } = require("path");

dotenv.config({ path: resolve(__dirname, ".env.local") });

mongoose.connect(process.env.MONGODB_URI).then(() => {
  console.log("Connected to MongoDB");
}).catch(err => {
  console.error(err);
});

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true },
  description: String
});

const Category = mongoose.models.Category || mongoose.model("Category", categorySchema);

async function seed() {
  try {
    const existingCount = await Category.countDocuments();
    if (existingCount === 0) {
      await Category.insertMany([
        { name: "Technology", slug: "technology", description: "Tech news and updates" },
        { name: "Business", slug: "business", description: "Business and finance" },
        { name: "Lifestyle", slug: "lifestyle", description: "Health and life" }
      ]);
      console.log("Seeded 3 basic categories successfully.");
    } else {
      console.log("Categories already exist.");
    }
  } catch (err) {
    console.error("Error seeding categories:", err);
  } finally {
    process.exit(0);
  }
}

seed();
