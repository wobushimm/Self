export function createCommandQueue() {
  const queues = new Map();
  return {
    run(key, task) {
      const previous = queues.get(key) || Promise.resolve();
      const next = previous.catch(() => {}).then(task);
      queues.set(key, next);
      const clear = () => { if (queues.get(key) === next) queues.delete(key); };
      next.then(clear, clear);
      return next;
    },
    pending: key => queues.has(key),
  };
}
