import chalk from "chalk";

const bigTask = (label: string) => {
  let i = 0;
  Array.from({ length: 999999 }, () => {
    i = (i + 1) * (i + 2) * (i + 3);
    return i;
  });
  return label;
};

const demonstrateAsyncPatterns = async () => {
  console.log(chalk.bgBlue.white.bold(" 🔄 Event Loop Phases Demonstration "));
  console.log();

  // Pattern 1: Synchronous execution (baseline)
  console.log(chalk.yellow("⚡ 1. SYNCHRONOUS (immediate)"));
  console.log(chalk.green("  ✓ " + bigTask("Sync task completed")));
  console.log();

  // Pattern 2: Promise.then() - microtask queue
  console.log(chalk.cyan("🔷 2. PROMISE (microtask queue)"));
  Promise.resolve(true).then(() => {
    console.log(chalk.green("  ✓ " + bigTask("Promise task completed")));
  });

  // Pattern 3: process.nextTick() - microtask queue (before promises)
  console.log(
    chalk.cyan("🔹 3. NEXT_TICK (microtask queue - highest priority)"),
  );
  process.nextTick(() => {
    console.log(chalk.green("  ✓ " + bigTask("NextTick task completed")));
  });

  // Pattern 4: setImmediate() - check phase (after I/O)
  console.log(chalk.magenta("📋 4. SET_IMMEDIATE (check phase)"));
  setImmediate(() => {
    console.log(chalk.green("  ✓ " + bigTask("SetImmediate task completed")));
  });

  // Pattern 5: setTimeout() - timer queue
  console.log(chalk.red("⏱️  5. SET_TIMEOUT (timer queue with 0ms delay)"));
  setTimeout(() => {
    console.log(chalk.green("  ✓ " + bigTask("SetTimeout task completed")));
  }, 0);

  // Pattern 6: setInterval() - timer queue (repeating)
  console.log(
    chalk.red("⏰ 6. SET_INTERVAL (timer queue - repeating, runs once)"),
  );
  let intervalCount = 0;
  const intervalId = setInterval(() => {
    intervalCount++;
    console.log(
      chalk.green(
        `  ✓ ${bigTask(`SetInterval task completed (run ${intervalCount})`)}`,
      ),
    );
    if (intervalCount >= 1) {
      clearInterval(intervalId);
    }
  }, 0);

  console.log();
  console.log(chalk.bgGreen.black.bold(" 📊 Expected Execution Order "));
  console.log(chalk.yellow("1. ⚡ Synchronous code"));
  console.log(chalk.cyan("2. 🔹 process.nextTick() callbacks"));
  console.log(chalk.cyan("3. 🔷 Promise.then() callbacks"));
  console.log(chalk.red("4. ⏱️  setTimeout/setInterval (timer phase)"));
  console.log(chalk.magenta("5. 📋 setImmediate() (check phase)"));
  console.log();
  console.log(
    chalk.dim(
      "Note: setImmediate runs AFTER timers, not before. See Node.js event loop phases.",
    ),
  );
  console.log();
};

demonstrateAsyncPatterns();
