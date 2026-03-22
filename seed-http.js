const jwt = require('jsonwebtoken');

async function seed() {
  const secret = 'secret'; // The middleware fallback
  const token = jwt.sign({ id: '654321098765432109876543' }, secret, { expiresIn: '1h' });

  const categories = [
    { name: "Lifestyle", slug: "lifestyle", description: "Everyday life, wellness, and health." },
    { name: "Personal Growth", slug: "personal-growth", description: "Self improvement and mindset." },
    { name: "Wealth", slug: "wealth", description: "Finance, investments, and wealth." },
    { name: "Tools", slug: "tools", description: "Software and tools recommendations." },
    { name: "Guides", slug: "guides", description: "How-to guides and tutorials." }
  ];

  for (const cat of categories) {
    try {
      const res = await fetch('http://localhost:5000/api/categories', {
         method: 'POST',
         headers: {
           'Content-Type': 'application/json',
           'Authorization': `Bearer ${token}`
         },
         body: JSON.stringify(cat)
      });
      const data = await res.json();
      console.log(`Seeded ${cat.name}:`, data.success ? 'Success' : `Failed - ${data.message || 'Unknown Error'}`);
    } catch (e) {
      console.error(`Error seeding ${cat.name}:`, e.message);
    }
  }
}
seed();
