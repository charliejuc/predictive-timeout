const predictiveTimeout = require('./predictiveTimeout');

// Mock process function that simulates work
// It takes between 50ms and 150ms to complete each batch
let batchesProcessed = 0;
const totalBatches = 20;

async function mockProcess() {
	if (batchesProcessed >= totalBatches) {
		return false; // No more work
	}

	// Simulate variable processing time (50ms to 150ms)
	const processingTime = Math.floor(Math.random() * 100) + 50;
	await new Promise(resolve => setTimeout(resolve, processingTime));

	batchesProcessed++;
	console.log(`Processed batch ${batchesProcessed} in ${processingTime}ms`);

	return true; // More work to do
}

async function runTest() {
	const timeout = 1000; // 1 second timeout
	const buffer = 200;   // 200ms buffer
	console.log(`Starting predictive timeout test with ${timeout}ms limit and ${buffer}ms buffer...`);

	try {
		const result = await predictiveTimeout(mockProcess, timeout, { bufferMs: buffer });
		console.log('Test finished:', result);
		if (!result.finished) {
			console.log('Note: The process was stopped early by the predictive timeout.');
		} else {
			console.log('Note: The process completed all batches.');
		}
	} catch (err) {
		console.error('Test failed:', err);
	}
} runTest();
