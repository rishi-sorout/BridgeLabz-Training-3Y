
// Part 1: Callback Hell

function design(callback) {
    setTimeout(() => {
        console.log("Design completed");
        callback();
    }, 1000);
}

function build(callback) {
    setTimeout(() => {
        console.log("Build completed");
        callback();
    }, 1000);
}

function test(callback) {
    setTimeout(() => {
        console.log("Testing completed");
        callback();
    }, 1000);
}

function deploy(callback) {
    setTimeout(() => {
        console.log("Deployment completed");
        callback();
    }, 1000);
}

function celebrate(callback) {
    setTimeout(() => {
        console.log("Celebration time!");
        callback();
    }, 1000);
}

console.log("Callback Hell Pipeline Started");

design(() => {
    build(() => {
        test(() => {
            deploy(() => {
                celebrate(() => {
                    console.log("Callback pipeline finished!");
                });
            });
        });
    });
});


// Part 2: Async/Await

function asyncStage(stageName) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(stageName + " completed");
            resolve();
        }, 1000);
    });
}

async function runPipeline() {
    console.log("Async/Await Pipeline Started");

    await asyncStage("Design");
    await asyncStage("Build");
    await asyncStage("Test");
    await asyncStage("Deploy");
    await asyncStage("Celebrate");

    console.log("Async/Await pipeline finished!");
}

runPipeline();

/*
Why async/await is better:

1. Code looks similar to synchronous code.
2. Avoids deeply nested callbacks.
3. Makes sequential operations easier to understand.
4. Error handling can be done using try/catch.

Note: Both examples execute independently.
*/
