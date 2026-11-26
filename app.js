let products = [
    {
        name: "Fjallraven Backpack",
        price: "$109.95",
        rating: "⭐⭐⭐⭐⭐",
        category: "Backpacks",
        description: "A stylish and durable backpack for everyday use.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400"
    },
    {
        name: "Mens Casual Shirt",
        price: "$22.30",
        rating: "⭐⭐⭐⭐",
        category: "Clothing",
        description: "Comfortable casual shirt for daily wear.",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
    },
    {
        name: "Mens Cotton Jacket",
        price: "$55.99",
        rating: "⭐⭐⭐⭐",
        category: "Clothing",
        description: "Premium cotton jacket with a modern design.",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400"
    },
    {
        name: "Mens Casual Slim Fit",
        price: "$15.99",
        rating: "⭐⭐⭐⭐",
        category: "Clothing",
        description: "Simple and comfortable slim fit clothing.",
        image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400"
    },
    {
        name: "Dragon Station Chain",
        price: "$695",
        rating: "⭐⭐⭐⭐⭐",
        category: "Jewelry",
        description: "Elegant silver chain with a unique design.",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400"
    },
    {
        name: "Gold Bracelet",
        price: "$120",
        rating: "⭐⭐⭐⭐",
        category: "Jewelry",
        description: "Beautiful bracelet for special occasions.",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400"
    },
    {
        name: "Smart Watch",
        price: "$89.99",
        rating: "⭐⭐⭐⭐⭐",
        category: "Electronics",
        description: "Smart watch with useful daily features.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
        name: "Wireless Headphones",
        price: "$45.50",
        rating: "⭐⭐⭐⭐",
        category: "Electronics",
        description: "Wireless headphones with clear sound.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
        name: "Running Shoes",
        price: "$65.00",
        rating: "⭐⭐⭐⭐",
        category: "Shoes",
        description: "Comfortable shoes for everyday activities.",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
        name: "Travel Backpack",
        price: "$49.99",
        rating: "⭐⭐⭐⭐⭐",
        category: "Bags",
        description: "Spacious backpack for travel and school.",
        image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=400"
    },
    {
        name: "Ladies Handbag",
        price: "$39.99",
        rating: "⭐⭐⭐⭐",
        category: "Bags",
        description: "Elegant handbag with a modern look.",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400"
    },
    {
        name: "Sunglasses",
        price: "$25.00",
        rating: "⭐⭐⭐⭐",
        category: "Accessories",
        description: "Stylish sunglasses for everyday use.",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400"
    },
    {
        name: "Digital Camera",
        price: "$199.99",
        rating: "⭐⭐⭐⭐⭐",
        category: "Electronics",
        description: "Capture your favorite moments.",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400"
    },
    {
        name: "Bluetooth Speaker",
        price: "$35.99",
        rating: "⭐⭐⭐⭐",
        category: "Electronics",
        description: "Portable speaker with quality sound.",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400"
    },
    {
        name: "Leather Wallet",
        price: "$19.99",
        rating: "⭐⭐⭐⭐",
        category: "Accessories",
        description: "Classic wallet with multiple compartments.",
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400"
    },
    {
        name: "Women's Jacket",
        price: "$75.00",
        rating: "⭐⭐⭐⭐⭐",
        category: "Clothing",
        description: "Beautiful jacket with a comfortable fit.",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=450&fit=crop"
    },
    {
        name: "Silver Ring",
        price: "$29.99",
        rating: "⭐⭐⭐⭐",
        category: "Jewelry",
        description: "Simple and elegant silver ring.",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400"
    },
    {
        name: "Sports Watch",
        price: "$59.99",
        rating: "⭐⭐⭐⭐",
        category: "Accessories",
        description: "Modern watch for an active lifestyle.",
        image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400"
    },
    {
        name: "Casual Sneakers",
        price: "$42.00",
        rating: "⭐⭐⭐⭐⭐",
        category: "Shoes",
        description: "Lightweight sneakers for daily wear.",
        image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400"
    },
    {
        name: "Laptop Bag",
        price: "$34.99",
        rating: "⭐⭐⭐⭐",
        category: "Bags",
        description: "Protective laptop bag for everyday use.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400"
    }
];

let container = document.getElementById("products");

container.innerHTML = products.map(function(product) {

    return `
        <div class="card">

            <img src="${product.image}" alt="${product.name}">

            <div class="details">

                <p class="category">${product.category}</p>

                <h3>${product.name}</h3>

                <p class="rating">${product.rating}</p>

                <p class="description">
                    ${product.description}
                </p>

                <p class="price">${product.price}</p>

            </div>

        </div>
    `;

}).join("");
