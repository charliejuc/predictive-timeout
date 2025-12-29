# Predictive Timeout

A JavaScript utility that executes batch processes while predicting potential timeouts. It monitors the maximum time taken by previous iterations and stops early if the next iteration is likely to exceed the remaining time budget.

## Features

- **Predictive Early Exit**: Stops execution before a timeout occurs by calculating if the next batch can fit within the remaining time.
- **High Precision**: Uses `performance.now()` for accurate sub-millisecond timing.
- **Simple API**: Easy to integrate with any batch-based async process.

## Usage

```javascript
const predictiveTimeout = require('./predictiveTimeout');

async function myProcess() {
    // Perform work...
    return hasMoreWork; // Return false or null when finished
}

const timeoutMs = 5000; // 5 seconds
const result = await predictiveTimeout(myProcess, timeoutMs);

console.log(result);
// { finished: boolean, iterations: number, elapsed: number, maxIterationTime: number }
```
