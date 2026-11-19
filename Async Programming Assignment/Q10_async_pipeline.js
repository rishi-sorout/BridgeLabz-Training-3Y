
// Common function for simulating asynchronous steps
function deliveryStep(stepName, successMessage) {
    return new Promise((resolve, reject) => {

        // Random delay between 1 and 2 seconds
        const delay = Math.floor(Math.random() * 1000) + 1000;

        setTimeout(() => {

            // 20% chance of failure
            if (Math.random() > 0.2) {
                console.log(successMessage);
                resolve(stepName + " completed");
            } else {
                reject(stepName + " failed");
            }

        }, delay);
    });
}

// Individual delivery steps
function takeOrder() {
    return deliveryStep("Take Order", "Step 1: Order taken");
}

function prepare() {
    return deliveryStep("Prepare", "Step 2: Food prepared");
}

function pack() {
    return deliveryStep("Pack", "Step 3: Package ready");
}

function dispatch() {
    return deliveryStep("Dispatch", "Step 4: Out for delivery");
}

function deliver() {
    return deliveryStep("Deliver", "Delivery completed!");
}

// Execute the entire pipeline
async function runPipeline() {

    console.log("Start Pipeline");

    try {
        // Each await pauses this async function until
        // the current Promise settles successfully.

        await takeOrder();
        await prepare();
        await pack();
        await dispatch();
        await deliver();

        console.log("All delivery steps completed successfully!");

    } catch (error) {

        // If any step rejects, control moves here.
        // Remaining steps will not execute.

        console.log("Pipeline failed!");
        console.log("Reason:", error);
    }
}

// Start execution
runPipeline();

/*
Event Loop Explanation:

1. runPipeline() starts executing synchronously.
2. Each delivery function returns a Promise.
3. await suspends runPipeline() while waiting.
4. JavaScript can execute other tasks during this time.
5. When a Promise resolves, the async function
   resumes through the microtask queue.
6. If a Promise rejects, catch handles the error.
7. The next delivery step executes only after
   the previous step succeeds.
*/
