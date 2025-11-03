# Error Handling in Concurrent Code Practice & Reference

## Purpose

- Practice with error handling across async operations and promises
- Quick reference guide for avoiding silent failures and unhandled rejections

## To Do

- Set up a global unhandledRejection handler to detect uncaught promise
  rejections
- Demonstrate the difference between try/catch in async/await vs promise
  .catch()
- Show how errors propagate differently through promise chains vs sequential
  async/await
- Create a scenario with Promise.all() where one promise fails (all-or-nothing
  semantics)
- Compare error handling with Promise.allSettled() for partial failures
- Implement a retry mechanism with exponential backoff for failed operations
- Show what happens when errors occur in stream event handlers
- Create a finally block that runs cleanup code regardless of success or failure
- Demonstrate the difference between operational errors and programmer errors
- Implement a graceful degradation pattern where one service fails but others
  continue
- List the situations where these tools should be considered or avoided
- List the code and software architecture patterns these tools can help you
  implemenent
- List the code and software architecture anitpatterns these tools can help you
  avoid
