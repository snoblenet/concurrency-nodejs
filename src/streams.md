# Node.js Streams and Backpressure Practice & Reference

## Purpose

- Practice with streams, backpressure, and flow control
- Quick reference guide for handling large data without exhausting memory

## To Do

- Create a readable stream that emits data and monitor backpressure signals
- Implement a writable stream that respects the 'drain' event when .write()
  returns false
- Compare .pipe() vs pipeline() - which handles errors better and why?
- Set different highWaterMark values and observe memory impact on large data
  transfers
- Demonstrate object mode streams vs buffer mode
- Create a transform stream that modifies data in the pipeline
- Show what happens if you ignore backpressure signals (memory leak)
- Implement error handling in a stream pipeline without memory leaks
- Use async iteration (for await...of) instead of .pipe() and compare the code
  clarity
- List the situations where these tools should be considered or avoided
- List the code and software architecture patterns these tools can help you
  implemenent
- List the code and software architecture anitpatterns these tools can help you
  avoid
