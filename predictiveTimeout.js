/**
 * Executes a process repeatedly until it's finished or a timeout is predicted.
 * 
 * @param {Function} processFn - An async function that performs a batch of work. 
 *                               Should return `false` or `null` when there is no more work.
 * @param {number} timeoutMs - The total time allowed for the execution in milliseconds.
 * @param {Object} [options] - Optional configuration.
 * @param {number} [options.bufferMs=0] - Additional buffer time in ms to ensure timeout is never reached.
 * @returns {Promise<{ finished: boolean, iterations: number, elapsed: number, maxIterationTime: number }>}
 */
async function predictiveTimeout(processFn, timeoutMs, options = {}) {
	const { bufferMs = 0 } = options;
	const startTime = performance.now();
	let maxExecutionTime = 0;
	let iteration = 0;
	let finished = false;

	let canFitAnotherIteration = true;

	do {
		const iterStartTime = performance.now();

		const hasMore = await processFn();
		const iterDuration = performance.now() - iterStartTime;

		// Update the maximum observed execution time
		maxExecutionTime = Math.max(maxExecutionTime, iterDuration);

		iteration++;

		// If the process indicates it's finished, exit the loop
		if (hasMore === false || hasMore === null) {
			finished = true;
		}

		const elapsed = performance.now() - startTime;
		const estimatedTotalTime = elapsed + maxExecutionTime + bufferMs;
		canFitAnotherIteration = estimatedTotalTime <= timeoutMs;
	} while (!finished && canFitAnotherIteration);

	return {
		finished,
		iterations: iteration,
		elapsed: performance.now() - startTime,
		maxIterationTime: maxExecutionTime
	};
}

module.exports = predictiveTimeout;
