# Concurrency Limiting Practice & Reference

## Purpose

- Practice with rate limiting and concurrent operation limits
- Quick reference guide for preventing resource exhaustion

## To Do

- Implement a basic concurrency limiter that runs at most N promises at a time
- Create a queue-based limiter that queues excess operations
- Demonstrate the difference between limiting concurrency vs
  debouncing/throttling
- Show what happens without a limiter: overwhelming an external service or
  exhausting connections
- Implement retry logic combined with concurrency limiting
- Add metrics: track concurrent operations in flight, queue length, completion
  times
- Create a limiter that supports variable costs (some operations "cost" more
  concurrency tokens)
- Compare a simple implementation vs using a library like p-limit
- Handle cancellation within the limiter (abort signals propagation)
- Create a priority queue limiter where some operations jump the queue
- List the situations where these tools should be considered or avoided
- List the code and software architecture patterns these tools can help you
  implemenent
- List the code and software architecture anitpatterns these tools can help you
  avoid
