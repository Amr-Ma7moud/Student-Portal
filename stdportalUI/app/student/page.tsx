"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function StudentDashboard() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to the main dashboard which is already student-focused
    router.push("/dashboard")
  }, [router])

  return null
}
