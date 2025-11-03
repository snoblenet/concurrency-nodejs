# Node.js Event Loop Practice & Reference

## Purpose

- Practice with async patterns: promises, nextTick, setImmediate, setTimeout,
  setInterval
- Quick reference guide for understanding event loop phases and execution order

## Event Loop Execution Order

The event loop phases execute in this order:

1. **Synchronous code** - executes immediately
2. **Microtask Queue** - process.nextTick(), then Promise callbacks
3. **Timer Phase** - setTimeout(), setInterval()
4. **Check Phase** - setImmediate()

**Key:** setImmediate() runs AFTER timers, not before!

## To Do

- Queue multiple nextTick or Promise callbacks and see how they're ordered
  relative to each other
- Refactor to use async/await and observe how it relates to the microtask queue
- Create a nested callback scenario where a callback schedules new callbacks,
  showing batching behavior
- Mix all async patterns in a single test and document the exact execution order
  (create a timeline)
- Add high-resolution timer (performance.now()) to measure delays between phases
- Show what happens with microtask starvation: a tight loop of promises
  preventing macrotasks
- Demonstrate a rejected Promise and how it's handled differently than resolved
  ones
- Create an example where order matters: schedule I/O, then understand how
  nextTick interacts with it
- Compare setImmediate() vs setTimeout(0) and explain why they behave
  differently
- List the situations where these tools should be considered or avoided
- List the code and software architecture patterns these tools can help you
  implemenent
- List the code and software architecture anitpatterns these tools can help you
  avoid
