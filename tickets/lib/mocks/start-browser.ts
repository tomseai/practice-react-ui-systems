let workerStartPromise: Promise<void> | undefined

export function startMockWorker() {
  if (process.env.NODE_ENV !== "development") {
    return Promise.resolve()
  }

  workerStartPromise ??= import("./browser")
    .then(({ worker }) =>
      worker.start({
        onUnhandledRequest: "bypass",
        quiet: true,
      })
    )
    .then(() => undefined)

  return workerStartPromise
}

