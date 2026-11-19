
// Constructor function
function Product(name, price) {
    this.name = name;
    this.price = price;
}

// Adding method to Product prototype
Product.prototype.applyDiscount = function(percent) {

    const discountAmount = (this.price * percent) / 100;

    const newPrice = this.price - discountAmount;

    return newPrice;
};

// Creating three products
const product1 = new Product("Laptop", 50000);
const product2 = new Product("Mobile", 20000);
const product3 = new Product("Headphones", 3000);

// Applying different discounts
console.log(product1.name, "Original Price:", product1.price);
console.log("Discounted Price:", product1.applyDiscount(10));

console.log("-------------------------");

console.log(product2.name, "Original Price:", product2.price);
console.log("Discounted Price:", product2.applyDiscount(15));

console.log("-------------------------");

console.log(product3.name, "Original Price:", product3.price);
console.log("Discounted Price:", product3.applyDiscount(20));

/*
Abstraction:

The applyDiscount() method hides the internal
discount calculation.

We only need to call:
product1.applyDiscount(10)

We don't need to write the discount formula
every time we calculate a discounted price.
*/
