
console.log("Start");

// setTimeout callback is a macrotask
setTimeout(() => {
    console.log("Macrotask: setTimeout");
}, 0);

// Promise.then callback is a microtask
Promise.resolve().then(() => {
    console.log("Microtask: Promise");
});

// Synchronous execution
console.log("Synchronous log");

console.log("End");

/*
Expected Output:

Start
Synchronous log
End
Microtask: Promise
Macrotask: setTimeout

Explanation:

1. Synchronous code executes first.
2. Promise.then() callbacks enter the microtask queue.
3. setTimeout() callbacks enter the macrotask queue.
4. After synchronous execution finishes, JavaScript
   executes all available microtasks.
5. Then it executes macrotasks.

Therefore, Promise callbacks execute before setTimeout.
*/
