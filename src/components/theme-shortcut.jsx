"use client"

import * as React from "react"
import { useTheme } from "next-themes"

export function ThemeShortcut() {
  const { theme, setTheme, systemTheme } = useTheme()

  React.useEffect(() => {
    const handleKeyDown = (e) => {
      const activeElement = document.activeElement
      if (
        activeElement instanceof HTMLInputElement ||
        activeElement instanceof HTMLTextAreaElement ||
        activeElement?.isContentEditable
      ) {
        return
      }

      if (e.key === "d" || e.key === "D") {
        e.preventDefault()
        const currentTheme = theme === "system" ? systemTheme : theme
        setTheme(currentTheme === "dark" ? "light" : "dark")
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [theme, setTheme, systemTheme])

  return null
}