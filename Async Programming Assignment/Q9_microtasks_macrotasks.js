
/*
Predicted Output:

Script start
Script end
Promise callback
Timeout callback

Explanation:

1. console.log() executes synchronously.
2. setTimeout() schedules a macrotask.
3. Promise.then() schedules a microtask.
4. Synchronous code finishes first.
5. Microtasks execute before macrotasks.
*/

console.log("Script start");

setTimeout(() => {
    console.log("Timeout callback");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise callback");
});

console.log("Script end");
