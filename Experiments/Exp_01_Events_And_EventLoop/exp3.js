// Visualize the Event Loop using
// process.nextTick(), Promise.then(), setTimeout(), and setImmediate()

console.log("1. Start");

process.nextTick(() => {
    console.log("2. process.nextTick()");
});

Promise.resolve().then(() => {
    console.log("3. Promise.then()");
});

setTimeout(() => {
    console.log("4. setTimeout() - 0ms");
}, 0);

setImmediate(() => {
    console.log("5. setImmediate()");
});

console.log("6. End");
