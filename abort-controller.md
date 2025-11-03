# AbortController and AbortSignal Practice & Reference

## Purpose

- Practice with request cancellation and timeout handling
- Quick reference guide for propagating cancellation through async operations

## To Do

- Implement a basic abort scenario: start an operation then cancel it
- Use AbortSignal.timeout() to automatically abort after N milliseconds
- Create multiple dependent operations and abort them all at once
- Compose multiple abort signals using AbortSignal.any()
- Integrate AbortSignal with fetch() for request cancellation
- Demonstrate the difference between throwIfAborted() and checking
  signal.aborted
- Create a custom async function that accepts an abort signal parameter
- Show proper cleanup: what resources need to be released when aborted?
- Implement a race between an operation and an abort signal timeout
- Demonstrate cascading cancellation: when parent aborts, all children abort too
- List the situations where these tools should be considered or avoided
- List the code and software architecture patterns these tools can help you
  implemenent
- List the code and software architecture anitpatterns these tools can help you
  avoid
