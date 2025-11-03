# Node.js Worker Threads Practice & Reference

## Purpose

- Practice with Worker() constructor, worker lifecycle, and thread communication
- Quick reference guide for using workers in future projects

## To Do

- Handle errors and exceptions from workers using the 'error' event handler
- Add a try-catch in the worker thread itself to see how errors propagate back
- Implement a reusable worker pool that reuses workers instead of creating new
  ones per task
- Use SharedArrayBuffer and Atomics to share mutable state between workers
  (e.g., a counter)
- Benchmark: run bigTask() on the main thread vs in workers, compare timing
- Try using transferList to transfer ownership of large objects instead of
  copying them
- Add a timeout mechanism that gracefully shuts down workers and joins remaining
  work
- Implement Worker-to-Worker communication (spawn a worker that spawns another
  worker)
- Use workerData to pass complex initialization data, not just a simple workerId
- List the situations where these tools should be considered or avoided
- List the code and software architecture patterns these tools can help you
  implemenent
- List the code and software architecture anitpatterns these tools can help you
  avoid
