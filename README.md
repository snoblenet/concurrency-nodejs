# Concurrency in Node.js

⚠️ **Work in Progress** - 2 of 10 modules have executable code. All modules
deliberately include "To Do" items for practice and experimentation.

A practice and reference project for understanding Node.js concurrency patterns.

## Quick Start

Run any module to practice and explore:

```bash
npm run abort-controller   # Cancellation and timeouts
npm run async-generators   # Async iteration patterns
npm run concurrency-limits # Rate limiting
npm run error-handling     # Error patterns in async code
npm run events             # Event-driven architecture
npm run promises           # Promise combinators
npm run resource-cleanup   # Memory management
npm run streams            # Streams and backpressure
npm run ticks              # Event loop phases
npm run workers            # Worker threads
```

## Modules

Each module includes:

- **Source code** (`.ts`) - Clean, minimal implementation to practice with
- **Documentation** (`.md`) - Purpose, learning goals, and To Do items for
  deeper exploration

### Module List

| Status | Module             | Script                       | Focus                                       |
| ------ | ------------------ | ---------------------------- | ------------------------------------------- |
| ⬜ 0%  | abort-controller   | `npm run abort-controller`   | Cancellation and timeout handling           |
| ⬜ 0%  | async-generators   | `npm run async-generators`   | Async iteration and composable patterns     |
| ⬜ 0%  | concurrency-limits | `npm run concurrency-limits` | Rate limiting and resource management       |
| ⬜ 0%  | error-handling     | `npm run error-handling`     | Error patterns in concurrent code           |
| ⬜ 0%  | events             | `npm run events`             | Event-driven vs request-driven architecture |
| ⬜ 0%  | promises           | `npm run promises`           | Promise combinators and error semantics     |
| ⬜ 0%  | resource-cleanup   | `npm run resource-cleanup`   | Cleanup, lifecycle management, memory leaks |
| ⬜ 0%  | streams            | `npm run streams`            | Streams, backpressure, flow control         |
| 🟨 60% | ticks              | `npm run ticks`              | Event loop phases and async patterns        |
| 🟨 60% | workers            | `npm run workers`            | Worker threads, multi-threaded concurrency  |

**Status Legend:** ⬜ 0% · 🟥 20% · 🟧 40% · 🟨 60% · 🟩 80% · 🟢 100%

## How to Use

1. Pick a module that interests you
2. Read the corresponding `.md` file for context and learning goals
3. Review the `.ts` file to see the current implementation (check the status
   emoji)
4. Follow the To Do items in the `.md` file to extend the corresponding `.ts`
   file -- this hands-on practice will deepen your understanding
5. Run the script with `npm run <module>` to see your changes in action

## Getting Started

```bash
npm install
npm run check  # TypeScript type check
npm run ticks  # Try the event loop demo first
```
