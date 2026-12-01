
// Filtering an array of object to display items based on a search query (e.g., filtering products by type).

const products = [
    { name: "Laptop", type: "Electronics" },
    { name: "Phone", type: "Electronics" },
    { name: "Tablet", type: "Electronics" },
    { name: "Monitor", type: "Electronics" },

    { name: "Shirt", type: "Clothing" },
    { name: "Pants", type: "Clothing" },
    { name: "Jacket", type: "Clothing" },
    { name: "Hoodie", type: "Clothing" },

    { name: "Shoes", type: "Footwear" },
    { name: "Sandals", type: "Footwear" },
    { name: "Boots", type: "Footwear" },

    { name: "Sofa", type: "Furniture" },
    { name: "Table", type: "Furniture" },
    { name: "Chair", type: "Furniture" },

    { name: "Apple", type: "Groceries" },
    { name: "Milk", type: "Groceries" },
    { name: "Bread", type: "Groceries" },

    { name: "Football", type: "Sports" },
    { name: "Bat", type: "Sports" },
    { name: "Cricket Ball", type: "Sports" },

    { name: "Watch", type: "Accessories" },
    { name: "Sunglasses", type: "Accessories" }
];

let newArr = products.filter((product) => {
    return product.type === "Footwear";
	
});



console.log(newArr);
