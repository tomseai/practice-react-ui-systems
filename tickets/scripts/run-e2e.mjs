import { spawn } from "node:child_process"
import { join } from "node:path"
import { setTimeout as wait } from "node:timers/promises"

const port = 3101
const baseURL = `http://localhost:${port}`
const forwardedArgs = process.argv.slice(2)
const nextBin = join(process.cwd(), "node_modules", "next", "dist", "bin", "next")
const playwrightCli = join(
  process.cwd(),
  "node_modules",
  "@playwright",
  "test",
  "cli.js"
)

const server = spawn(
  process.execPath,
  [nextBin, "dev", "--port", String(port)],
  {
    cwd: process.cwd(),
    stdio: "ignore",
    windowsHide: true,
  }
)

let serverExited = false
server.once("exit", () => {
  serverExited = true
})

let exitCode = 1

try {
  await waitForServer(`${baseURL}/gallery`)

  exitCode = await runPlaywright(forwardedArgs)
} catch (error) {
  console.error(error)
  exitCode = 1
} finally {
  await stopProcessTree(server.pid)
  process.exit(exitCode)
}

async function waitForServer(url) {
  const startedAt = Date.now()
  const timeoutMs = 120_000

  while (Date.now() - startedAt < timeoutMs) {
    if (serverExited) {
      throw new Error("Next dev server exited before Playwright could start.")
    }

    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(2_000),
      })

      if (response.ok) {
        return
      }
    } catch {
      // Keep polling until the dev server is ready or the timeout expires.
    }

    await wait(500)
  }

  throw new Error(`Timed out waiting for ${url}`)
}

function runPlaywright(args) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [playwrightCli, "test", ...args], {
      cwd: process.cwd(),
      env: {
        ...process.env,
        PLAYWRIGHT_EXTERNAL_SERVER: "1",
      },
      stdio: "inherit",
      windowsHide: true,
    })

    child.once("error", reject)
    child.once("exit", (code, signal) => {
      if (signal) {
        reject(new Error(`Playwright exited with signal ${signal}`))
        return
      }

      resolve(code ?? 1)
    })
  })
}

function stopProcessTree(pid) {
  if (!pid) {
    return Promise.resolve()
  }

  if (process.platform !== "win32") {
    server.kill("SIGTERM")
    return wait(500)
  }

  return new Promise((resolve) => {
    const killer = spawn("taskkill", ["/pid", String(pid), "/T", "/F"], {
      stdio: "ignore",
      windowsHide: true,
    })

    killer.once("exit", () => resolve())
    killer.once("error", () => resolve())
  })
}
