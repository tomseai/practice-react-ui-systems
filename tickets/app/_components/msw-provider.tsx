"use client"

import { useEffect } from "react"

import { startMockWorker } from "@/lib/mocks/start-browser"

export function MswProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    void startMockWorker()
  }, [])

  return children
}
