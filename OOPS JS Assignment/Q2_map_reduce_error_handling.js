
const menuItems = [
    { name: "Pizza", price: 250 },
    { name: "Burger", price: 120 },
    { name: "Pasta", price: 180 },
    { name: "Sandwich", price: 100 }
];

function calculateBill(orderItems) {
    try {
        // Extracting prices using map()
        const prices = orderItems.map((itemName) => {
            const item = menuItems.find((menuItem) => {
                return menuItem.name.toLowerCase() === itemName.toLowerCase();
            });

            if (!item) {
                throw new Error("Invalid menu item: " + itemName);
            }

            return item.price;
        });

        // Calculating total using reduce()
        const total = prices.reduce((sum, price) => {
            return sum + price;
        }, 0);

        console.log("Ordered Items:", orderItems);
        console.log("Total Bill: Rs.", total);

    } catch (error) {
        console.log("Order Error:", error.message);
    }
}

// Testing
calculateBill(["Pizza", "Burger"]);
calculateBill(["Pasta", "Sandwich"]);
calculateBill(["Pizza", "Ice Cream"]);
