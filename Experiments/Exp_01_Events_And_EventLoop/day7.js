// Simulate DOM-like event handling in Node.js using events
// Buttons: click and mouseover events
const EventEmitter = require("events");

class Button extends EventEmitter {
    click() {
        console.log("Button click event triggered");
        this.emit("click");
    }

    mouseover() {
        console.log("Button mouseover event triggered");
        this.emit("mouseover");
    }
}

const btn = new Button();

btn.on("click", () => {
    console.log("Click listener executed!");
});

btn.on("mouseover", () => {
    console.log("Mouseover listener executed!");
});

btn.click();
btn.mouseover();
