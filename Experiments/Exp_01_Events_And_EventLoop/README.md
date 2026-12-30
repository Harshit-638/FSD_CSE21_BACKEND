# Experiment 1: Events and Event Loop

## Aim
Demonstrate Node.js event-driven programming using `EventEmitter`, simulated DOM-like button events, and Event Loop execution order (`process.nextTick`, `setTimeout`, `setImmediate`).

## Concepts Covered
- Custom `EventEmitter` subclass (`EventEmitter.js`)
- Simulated `click` and `mouseover` button events (`day7.js`)
- Node.js Event Loop microtask vs macrotask scheduling (`exp3.js`)

## Run
```bash
npm run emitter
npm run button
npm run eventloop
```
