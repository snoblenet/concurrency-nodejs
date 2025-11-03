# Event-Driven Architecture and EventEmitter Practice & Reference

## Purpose

- Practice with custom EventEmitters and event-driven patterns
- Quick reference guide for when to use event-driven vs request-driven
  (promise-based) architecture
- Understanding the fundamental event model underlying streams, timers, signals,
  and more

## To Do

- Create a custom EventEmitter class that emits and listens to events
- Implement a scenario with .on() (continuous listening) vs .once() (one-time
  listener)
- Demonstrate memory leaks: add many listeners without removing them, then
  measure impact
- Properly remove listeners using .off() and measure memory recovery
- Show why EventEmitters require special 'error' event handling (unhandled
  errors crash the process)
- Compare two approaches: EventEmitter-based API vs Promise-returning API,
  discuss tradeoffs
- Compose events: listen to one emitter and re-emit events from another emitter
- Create a state machine using events (track state transitions as events)
- Demonstrate listener ordering: does event order matter? Add listeners in
  different orders
- Create an example where event-driven makes sense (file watcher, socket,
  continuous updates)
- Create an example where request-driven (promises) is cleaner and easier to
  reason about
- Show how to convert an event-based API to a promise-based one (EventEmitter ->
  Promise)
- Implement proper cleanup: remove all listeners when done to prevent memory
  leaks
- Understand the event loop interaction: when do event callbacks execute
  relative to promises?
- List the situations where these tools should be considered or avoided
- List the code and software architecture patterns these tools can help you
  implemenent
- List the code and software architecture anitpatterns these tools can help you
  avoid
