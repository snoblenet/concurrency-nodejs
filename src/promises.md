# Promise Combinators and Error Semantics Practice & Reference

## Purpose

- Practice with Promise.all(), allSettled(), race(), and any()
- Quick reference guide for choosing the right combinator for different
  scenarios

## To Do

- Implement scenarios showing Promise.all() fail-fast behavior vs allSettled()
- Create a race condition example using Promise.race() with timeouts
- Demonstrate Promise.any() with multiple rejections and how it aggregates
  errors
- Compare error messages from each combinator to understand their semantics
- Build a timeout wrapper using Promise.race() vs Promise.any()
- Handle partial failures gracefully: what to do when some promises fail and
  some succeed
- Create a fallback pattern where you try multiple async operations in sequence
- Show how to batch operations while collecting both successes and failures
- Demonstrate the performance difference between combinators when dealing with
  slow promises
- List the situations where these tools should be considered or avoided
- List the code and software architecture patterns these tools can help you
  implemenent
- List the code and software architecture anitpatterns these tools can help you
  avoid
