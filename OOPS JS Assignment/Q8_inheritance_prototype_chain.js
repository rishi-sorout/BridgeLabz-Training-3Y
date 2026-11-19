
class MovieTicket {
    constructor(movieName, seatNo, price) {
        this.movieName = movieName;
        this.seatNo = seatNo;
        this.price = price;
    }
}

// Adding method to parent class prototype
MovieTicket.prototype.printTicket = function() {
    console.log("Movie:", this.movieName);
    console.log("Seat Number:", this.seatNo);
    console.log("Ticket Price: Rs.", this.price);
};

class OnlineTicket extends MovieTicket {
    constructor(movieName, seatNo, price, convenienceFee) {
        super(movieName, seatNo, price);

        this.convenienceFee = convenienceFee;
    }

    getTotalAmount() {
        return this.price + this.convenienceFee;
    }
}

// Creating OnlineTicket objects
const ticket1 = new OnlineTicket(
    "Avengers",
    "A12",
    250,
    30
);

const ticket2 = new OnlineTicket(
    "Interstellar",
    "B15",
    300,
    40
);

// Calling inherited prototype method
console.log("Ticket 1 Details:");

ticket1.printTicket();

console.log("Convenience Fee: Rs.", ticket1.convenienceFee);
console.log("Total Amount: Rs.", ticket1.getTotalAmount());

console.log("-------------------------");

console.log("Ticket 2 Details:");

ticket2.printTicket();

console.log("Convenience Fee: Rs.", ticket2.convenienceFee);
console.log("Total Amount: Rs.", ticket2.getTotalAmount());

// Demonstrating prototype chain
console.log(
    "Prototype Chain:",
    Object.getPrototypeOf(ticket1) === OnlineTicket.prototype
);

console.log(
    "Parent Prototype:",
    Object.getPrototypeOf(OnlineTicket.prototype) === MovieTicket.prototype
);
