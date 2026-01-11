export const menuItems = [
    {
        id: 1,
        name: "Seared Scallops",
        description: "Pan-seared Atlantic scallops with cauliflower purée and truffle oil.",
        price: 28,
        category: "Starters",
        // Fixed: Reliable generic food image if specific one fails, but trying another specific one first
        image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?q=80&w=800&auto=format&fit=crop",
        popular: true,
    },
    {
        id: 2,
        name: "Azure Lobster Bisque",
        description: "Rich and creamy lobster soup with a hint of cognac and fresh chives.",
        price: 24,
        category: "Starters",
        // Fixed: Different soup image (Pumpkin/Lobster style to ensure visibility)
        image: "https://images.unsplash.com/photo-1548943487-a2e4e43b485c?q=80&w=800&auto=format&fit=crop",
        popular: false,
    },
    {
        id: 3,
        name: "Grilled Sea Bass",
        description: "Fresh sea bass fillet served with asparagus and lemon butter sauce.",
        price: 42,
        category: "Mains",
        // Fixed: Fish dish
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800&auto=format&fit=crop",
        popular: true,
    },
    {
        id: 4,
        name: "Wagyu Beef Burger",
        description: "Premium Wagyu beef patty, brioche bun, aged cheddar, and caramelized onions.",
        price: 36,
        category: "Mains",
        // Fixed: Burger image
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
        popular: true,
    },
    {
        id: 5,
        name: "Truffle Mushroom Risotto",
        description: "Arborio rice cooked with wild mushrooms, parmesan cheese, and black truffle glaze.",
        price: 34,
        category: "Mains",
        // Fixed: Risotto image
        image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=800&auto=format&fit=crop",
        popular: false,
    },
    {
        id: 6,
        name: "Chocolate Lava Cake",
        description: "Warm molten chocolate cake served with vanilla bean ice cream.",
        price: 16,
        category: "Desserts",
        // Fixed: Dessert image
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=800&auto=format&fit=crop",
        popular: true,
    },
];

export const salesData = [
    { name: 'Mon', sales: 4000, orders: 120 },
    { name: 'Tue', sales: 3000, orders: 98 },
    { name: 'Wed', sales: 5000, orders: 150 },
    { name: 'Thu', sales: 4500, orders: 140 },
    { name: 'Fri', sales: 8000, orders: 250 },
    { name: 'Sat', sales: 9500, orders: 300 },
    { name: 'Sun', sales: 7000, orders: 220 },
];

export const customerBehavior = [
    { name: 'New vs Returning', value: [40, 60], type: 'pie' },
    // Simplified for chart usage
];

export const tasteProfile = [
    { subject: 'Spicy', A: 120, fullMark: 150 },
    { subject: 'Sweet', A: 98, fullMark: 150 },
    { subject: 'Savory', A: 86, fullMark: 150 },
    { subject: 'Bitter', A: 50, fullMark: 150 },
    { subject: 'Sour', A: 65, fullMark: 150 },
    { subject: 'Umami', A: 100, fullMark: 150 },
];
