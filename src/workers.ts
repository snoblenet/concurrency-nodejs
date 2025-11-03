import chalk from "chalk";
import { Worker } from "worker_threads";
import { isMainThread, parentPort, workerData } from "node:worker_threads";

type Task = { taskId: string; requestId: string; workerId?: string };

type WorkerConfig = {
  workerId: string;
  tasks: Task[];
  timeout: number;
};

const workerConfigs: WorkerConfig[] = [
  {
    workerId: "Worker 1",
    tasks: [
      { taskId: "1", requestId: "Worker 1 Request 0" },
      { taskId: "2", requestId: "Worker 1 Request 1" },
      { taskId: "3", requestId: "Worker 1 Request 2" },
      { taskId: "4", requestId: "Worker 1 Request 3" },
      { taskId: "5", requestId: "Worker 1 Request 4" },
      { taskId: "6", requestId: "Worker 1 Request 5" },
    ],
    timeout: 6441,
  },
  {
    workerId: "Worker 2",
    tasks: [
      { taskId: "1", requestId: "Worker 2 Request 0" },
      { taskId: "2", requestId: "Worker 2 Request 1" },
      { taskId: "3", requestId: "Worker 2 Request 2" },
      { taskId: "4", requestId: "Worker 2 Request 3" },
      { taskId: "5", requestId: "Worker 2 Request 4" },
      { taskId: "6", requestId: "Worker 2 Request 5" },
    ],
    timeout: 6132,
  },
];

// nasty hack to avoid fighting with ESM
const THIS_FILE = "/Users/steven/code/async-test/workers.ts";

const runWorkers = async () => {
  console.log(chalk.bgMagenta.white.bold(" 👷 Worker Pool Demonstration "));
  console.log();

  const bigTask = (task: Task) => {
    let i = 0;

    Array.from({ length: 999999 }, () => {
      i = (i + 1) * (i + 2) * (i + 3);
      return i;
    });

    return task;
  };

  const createWorker = (workerConfig: WorkerConfig) => {
    const { workerId, tasks, timeout } = workerConfig;

    console.log(
      chalk.blue(`🚀 ${workerId} starting with ${tasks.length} tasks`),
    );

    const worker = new Worker(THIS_FILE, { workerData: { workerId } });

    setTimeout(() => {
      worker.terminate();
      console.log(
        chalk.yellow(`⏱️  ${workerId} terminated after timeout (${timeout}ms)`),
      );
    }, timeout);

    const sendNextTaskToWorker = () => {
      if (!tasks?.length) {
        worker.terminate();
        console.log(chalk.green(`✅ ${workerId} completed all tasks`));
        console.log();
        return;
      }

      const task = tasks.shift();
      worker.postMessage(task);
    };

    worker.on("message", (message: Task & { workerId: string }) => {
      console.log(
        chalk.green(`  ✓ ${message.workerId} completed: ${message.requestId}`),
      );

      sendNextTaskToWorker();
    });

    sendNextTaskToWorker();
  };

  if (isMainThread) {
    console.log(chalk.cyan(`🔨 Starting ${workerConfigs.length} workers...\n`));
    workerConfigs.forEach((workerConfig: WorkerConfig) =>
      createWorker(workerConfig),
    );
  } else {
    if (parentPort) {
      parentPort!.on("message", (message: Task) => {
        const { workerId } = workerData;
        // Synchronous execution only - process immediately
        parentPort!.postMessage(bigTask({ ...message, workerId }));
      });
    }
  }
};

runWorkers();
