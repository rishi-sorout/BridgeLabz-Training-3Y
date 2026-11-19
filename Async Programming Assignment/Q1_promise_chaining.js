
// Promise Chaining

function boilWater() {
    return new Promise((resolve, reject) => {
        const delay = Math.floor(Math.random() * 1000) + 1000;

        setTimeout(() => {
            if (Math.random() > 0.2) {
                console.log("Water boiled successfully!");
                resolve("Boiled Water");
            } else {
                reject("Failed to boil water!");
            }
        }, delay);
    });
}

function brewCoffee(water) {
    return new Promise((resolve, reject) => {
        const delay = Math.floor(Math.random() * 1000) + 1000;

        setTimeout(() => {
            if (Math.random() > 0.2) {
                console.log("Coffee brewed successfully!");
                resolve("Brewed Coffee");
            } else {
                reject("Failed to brew coffee!");
            }
        }, delay);
    });
}

function pourCoffee(coffee) {
    return new Promise((resolve, reject) => {
        const delay = Math.floor(Math.random() * 1000) + 1000;

        setTimeout(() => {
            if (Math.random() > 0.2) {
                console.log("Coffee poured into the cup!");
                resolve();
            } else {
                reject("Failed to pour coffee!");
            }
        }, delay);
    });
}

// Promise chaining
boilWater()
    .then((water) => brewCoffee(water))
    .then((coffee) => pourCoffee(coffee))
    .then(() => {
        console.log("Coffee ready for the team!");
    })
    .catch((error) => {
        console.log("Coffee preparation error:", error);
    });
