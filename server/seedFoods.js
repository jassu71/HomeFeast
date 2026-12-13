require("dotenv").config();

const mongoose = require("mongoose");
const Food = require("./models/Food");

const sampleFoods = [
  {
    name: "Hyderabadi Chicken Biryani",
    description: "Aromatic dum biryani with authentic spices.",
    price: 220,
    category: "Lunch",
    image:
      "https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Masala Dosa",
    description: "Crispy dosa served with potato masala and chutneys.",
    price: 80,
    category: "Breakfast",
    image:
      "https://images.unsplash.com/photo-1668236543090-82eba5ee1d6f?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Idli with Sambar",
    description: "Soft idlis with delicious homemade sambar.",
    price: 50,
    category: "Breakfast",
    image:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Andhra Chicken Curry",
    description: "Spicy Andhra-style chicken curry.",
    price: 180,
    category: "Dinner",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Paneer Butter Masala",
    description: "Paneer cooked in a creamy tomato gravy.",
    price: 160,
    category: "Lunch",
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Crispy Samosa",
    description: "Golden crispy samosas with spicy potato filling.",
    price: 30,
    category: "Snacks",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Vegetable Fried Rice",
    description: "Fresh vegetables tossed with seasoned rice.",
    price: 120,
    category: "Dinner",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Andhra Veg Meals",
    description: "Traditional Andhra meal with rice and curries.",
    price: 140,
    category: "Lunch",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Poori with Potato Curry",
    description: "Freshly prepared poori with potato curry.",
    price: 70,
    category: "Breakfast",
    image:
      "https://images.unsplash.com/photo-1626132647523-66f0bf8b73e8?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Gobi Manchurian",
    description: "Crispy cauliflower tossed in Indo-Chinese sauce.",
    price: 110,
    category: "Snacks",
    image:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Homemade Egg Fried Rice",
    description: "Egg fried rice prepared with fresh ingredients.",
    price: 130,
    category: "Dinner",
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Chicken 65",
    description: "Spicy crispy chicken bites with curry leaves.",
    price: 150,
    category: "Snacks",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=80",
  },
];

async function seedFoods() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from your .env file");
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("Connected to MongoDB");

    let insertedCount = 0;

    for (const item of sampleFoods) {
      const existingFood = await Food.findOne({ name: item.name });

      if (!existingFood) {
        await Food.create({
          ...item,
          available: true,
        });

        insertedCount++;
        console.log(`Added: ${item.name}`);
      } else {
        console.log(`Already exists: ${item.name}`);
      }
    }

    console.log(`\nSeed completed! Added ${insertedCount} new food items.`);
  } catch (error) {
    console.error("Seed error:", error.message);
  } finally {
    await mongoose.disconnect();
    process.exit();
  }
}

seedFoods();