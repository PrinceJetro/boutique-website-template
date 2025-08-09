// src/data/products.js
const products = [
  {
    id: 1,
    name: "Floral Summer Dress",
    price: 45000,
    category: "Female",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Red", "Blue", "Yellow"],
    material: "100% Cotton",
    stock: 25,
    description: "Beautiful floral dress perfect for summer outings.",
    images: [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80", // floral summer dress
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80"
    ],
    rating: 4.5,
    reviews: [
      { user: "Jane D.", rating: 5, comment: "Love this dress!" },
      { user: "Sarah M.", rating: 4, comment: "Great fit and material" }
    ],
    tags: ["dress", "summer", "floral", "casual"]
  },
  {
    id: 2,
    name: "Wireless Gaming Mouse",
    price: 60000,
    category: "Electronics",
    sizes: ["One Size"],
    colors: ["Black", "RGB"],
    material: "Plastic/Metal",
    stock: 42,
    description: "High precision gaming mouse with 16000 DPI and 8 programmable buttons.",
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80" // gaming mouse
    ],
    rating: 4.8,
    reviews: [
      { user: "GamerPro99", rating: 5, comment: "Best mouse I've ever used!" }
    ],
    tags: ["gaming", "electronics", "accessories"]
  },
  {
    id: 3,
    name: "Organic Matcha Powder",
    price: 12000,
    category: "Food",
    sizes: ["100g", "250g", "500g"],
    colors: ["Green"],
    material: "Organic green tea leaves",
    stock: 87,
    description: "Premium ceremonial grade matcha from Japan.",
    images: [
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80" // matcha powder
    ],
    rating: 4.7,
    reviews: [
      { user: "TeaLover", rating: 5, comment: "Authentic flavor and vibrant color" }
    ],
    tags: ["tea", "organic", "healthy"]
  },
  {
    id: 4,
    name: "Leather Wallet",
    price: 35000,
    category: "Accessories",
    sizes: ["One Size"],
    colors: ["Brown", "Black"],
    material: "Genuine Leather",
    stock: 18,
    description: "Slim minimalist wallet with RFID protection.",
    images: [
      "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80" // leather wallet
    ],
    rating: 4.3,
    reviews: [
      { user: "John S.", rating: 4, comment: "Good quality leather" }
    ],
    tags: ["wallet", "leather", "minimalist"]
  },
  {
    id: 5,
    name: "Yoga Mat",
    price: 30000,
    category: "Fitness",
    sizes: ["Standard", "Extra Long"],
    colors: ["Purple", "Blue", "Pink"],
    material: "Eco-friendly TPE",
    stock: 33,
    description: "Non-slip yoga mat with carrying strap included.",
    images: [
      "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80" // yoga mat
    ],
    rating: 4.6,
    reviews: [
      { user: "YogaMaster", rating: 5, comment: "Perfect thickness and grip" }
    ],
    tags: ["fitness", "yoga", "exercise"]
  },
  {
    id: 6,
    name: "Smart LED Bulb",
    price: 20000,
    category: "Home",
    sizes: ["Standard"],
    colors: ["White", "Multicolor"],
    material: "Plastic/Glass",
    stock: 56,
    description: "WiFi enabled smart bulb controllable via smartphone app.",
    images: [
      "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80" // smart LED bulb
    ],
    rating: 4.4,
    reviews: [
      { user: "TechGuy", rating: 4, comment: "Easy setup and works with Alexa" }
    ],
    tags: ["smart home", "lighting", "electronics"]
  },
  {
    id: 7,
    name: "Men's Running Shoes",
    price: 90000,
    category: "Male",
    sizes: ["8", "9", "10", "11", "12"],
    colors: ["Black/Red", "Blue/White"],
    material: "Mesh/Synthetic",
    stock: 22,
    description: "Lightweight running shoes with responsive cushioning.",
    images: [
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80" // men's running shoes
    ],
    rating: 4.9,
    reviews: [
      { user: "Runner123", rating: 5, comment: "Super comfortable for long distances" }
    ],
    tags: ["shoes", "running", "sports"]
  },
  {
    id: 8,
    name: "Bluetooth Speaker",
    price: 80000,
    category: "Electronics",
    sizes: ["Portable"],
    colors: ["Black", "Blue"],
    material: "Rubber/Metal",
    stock: 14,
    description: "Waterproof speaker with 20-hour battery life.",
    images: [
      "https://images.unsplash.com/photo-1512446733611-9099a758e63c?auto=format&fit=crop&w=400&q=80" // bluetooth speaker
    ],
    rating: 4.7,
    reviews: [
      { user: "MusicFan", rating: 5, comment: "Great sound quality for its size" }
    ],
    tags: ["audio", "portable", "waterproof"]
  },
  {
    id: 9,
    name: "Stainless Steel Water Bottle",
    price: 25000,
    category: "Outdoor",
    sizes: ["750ml", "1L"],
    colors: ["Silver", "Matte Black"],
    material: "Stainless Steel",
    stock: 39,
    description: "Double-walled insulation keeps drinks cold for 24 hours.",
    images: [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80" // stainless steel water bottle
    ],
    rating: 4.8,
    reviews: [
      { user: "HikerGirl", rating: 5, comment: "Never leaks and keeps water icy cold" }
    ],
    tags: ["eco-friendly", "hydration", "camping"]
  },
  {
    id: 10,
    name: "Wireless Earbuds",
    price: 130000,
    category: "Electronics",
    sizes: ["One Size"],
    colors: ["White", "Black"],
    material: "Plastic",
    stock: 28,
    description: "True wireless earbuds with active noise cancellation.",
    images: [
      "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=400&q=80" // wireless earbuds
    ],
    rating: 4.5,
    reviews: [
      { user: "Audiophile", rating: 4, comment: "Excellent sound and battery life" }
    ],
    tags: ["audio", "wireless", "tech"]
  },
  {
    id: 11,
    name: "Ceramic Plant Pot",
    price: 18500,
    category: "Home",
    sizes: ["Small", "Medium", "Large"],
    colors: ["Terracotta", "White", "Mint"],
    material: "Ceramic",
    stock: 41,
    description: "Handcrafted pot with drainage hole and saucer.",
    images: [
      "https://images.unsplash.com/photo-1503389152951-9c3d8b6e9c94?auto=format&fit=crop&w=400&q=80" // ceramic plant pot
    ],
    rating: 4.6,
    reviews: [
      { user: "PlantMom", rating: 5, comment: "Beautiful and sturdy" }
    ],
    tags: ["home decor", "gardening", "plants"]
  },
  {
    id: 12,
    name: "Graphic T-Shirt",
    price: 23000,
    category: "Unisex",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "White", "Gray"],
    material: "100% Cotton",
    stock: 64,
    description: "Soft cotton tee with vintage band print.",
    images: [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80" // graphic t-shirt
    ],
    rating: 4.2,
    reviews: [
      { user: "MusicLover", rating: 4, comment: "Great quality print" }
    ],
    tags: ["casual", "band", "t-shirt"]
  },
  {
    id: 13,
    name: "Digital Alarm Clock",
    price: 16000,
    category: "Home",
    sizes: ["Compact"],
    colors: ["Black", "White"],
    material: "Plastic",
    stock: 37,
    description: "LED display with adjustable brightness and USB charging port.",
    images: [
      "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80" // digital alarm clock
    ],
    rating: 4.0,
    reviews: [
      { user: "EarlyRiser", rating: 4, comment: "Simple and does the job well" }
    ],
    tags: ["alarm", "clock", "bedside"]
  },
  {
    id: 14,
    name: "Resistance Bands Set",
    price: 32500,
    category: "Fitness",
    sizes: ["Light", "Medium", "Heavy"],
    colors: ["Multicolor"],
    material: "Latex",
    stock: 19,
    description: "5-piece set with different resistance levels for full-body workouts.",
    images: [
      "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80" // resistance bands set
    ],
    rating: 4.7,
    reviews: [
      { user: "FitGuy", rating: 5, comment: "Versatile and durable" }
    ],
    tags: ["exercise", "home workout", "gym"]
  },
  {
    id: 15,
    name: "Hardcover Notebook",
    price: 17000,
    category: "Stationery",
    sizes: ["A5", "A4"],
    colors: ["Black", "Brown", "Navy"],
    material: "Leather/Paper",
    stock: 53,
    description: "Premium dotted notebook with 120gsm thick paper.",
    images: [
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80" // hardcover notebook
    ],
    rating: 4.9,
    reviews: [
      { user: "JournalKeeper", rating: 5, comment: "Perfect for bullet journaling" }
    ],
    tags: ["notebook", "writing", "planner"]
  }
];

export default products;