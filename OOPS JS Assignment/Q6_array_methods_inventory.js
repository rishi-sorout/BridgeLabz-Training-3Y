
const products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 50000, stock: 5 },
    { id: 2, name: "Mobile", category: "Electronics", price: 20000, stock: 15 },
    { id: 3, name: "Shirt", category: "Clothing", price: 1000, stock: 3 },
    { id: 4, name: "Jeans", category: "Clothing", price: 1500, stock: 20 },
    { id: 5, name: "Table", category: "Furniture", price: 5000, stock: 2 },
    { id: 6, name: "Chair", category: "Furniture", price: 2500, stock: 12 }
];

// 1. Get products having low stock
function getLowStockProducts() {
    return products.filter((product) => {
        return product.stock < 10;
    });
}

// 2. Sort products by price (ascending)
function sortProductsByPrice() {
    return [...products].sort((a, b) => {
        return a.price - b.price;
    });
}

// 3. Calculate total inventory value
function calculateTotalInventoryValue() {
    return products.reduce((total, product) => {
        return total + (product.price * product.stock);
    }, 0);
}

// 4. Group products by category
function groupByCategory() {
    return products.reduce((groups, product) => {

        const category = product.category;

        if (!groups[category]) {
            groups[category] = [];
        }

        groups[category].push(product);

        return groups;

    }, {});
}

// Testing all functions
console.log("Low Stock Products:");
console.table(getLowStockProducts());

console.log("Products Sorted By Price:");
console.table(sortProductsByPrice());

console.log(
    "Total Inventory Value: Rs.",
    calculateTotalInventoryValue()
);

console.log("Products Grouped By Category:");
console.log(groupByCategory());
