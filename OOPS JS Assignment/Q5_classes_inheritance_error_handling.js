
class User {
    constructor(name, rating) {
        this.name = name;
        this.rating = rating;
    }
}

class Driver extends User {
    constructor(name, rating, vehicleName, vehicleNumber) {
        super(name, rating);

        this.vehicleName = vehicleName;
        this.vehicleNumber = vehicleNumber;
    }
}

class Trip {
    constructor(fromLocation, toLocation, distance) {
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
    }

    calculateFare() {

        if (this.distance === undefined ||
            this.distance === null ||
            this.distance < 0 ||
            this.distance === "") {

            throw new Error("Invalid distance provided!");
        }

        // Assuming fare is Rs. 15 per kilometer
        const farePerKm = 15;

        return this.distance * farePerKm;
    }
}

// Creating a driver
const driver1 = new Driver(
    "Amit",
    4.8,
    "Swift Dzire",
    "HR26AB1234"
);

console.log("Driver Name:", driver1.name);
console.log("Driver Rating:", driver1.rating);
console.log("Vehicle:", driver1.vehicleName);
console.log("Vehicle Number:", driver1.vehicleNumber);

// Valid trip
try {
    const trip1 = new Trip("Mathura", "Agra", 60);

    console.log("From:", trip1.fromLocation);
    console.log("To:", trip1.toLocation);
    console.log("Total Fare: Rs.", trip1.calculateFare());

} catch (error) {
    console.log("Trip Error:", error.message);
}

// Invalid trip
try {
    const trip2 = new Trip("Mathura", "Agra", -10);

    console.log("Total Fare:", trip2.calculateFare());

} catch (error) {
    console.log("Trip Error:", error.message);
}
