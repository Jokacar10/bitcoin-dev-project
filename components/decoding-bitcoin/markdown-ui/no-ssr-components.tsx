"use client"

// ssr: false is not allowed in Server Components, so these dynamic imports live in a client module.
import dynamic from "next/dynamic"

export const SandpackComponent = dynamic(() => import("./sandpack"), {
    ssr: false
})

export const ExerciseSelector = dynamic(() => import("./exercise-selector"), {
    ssr: false
})

export const PythonPlayground = dynamic(() => import("./python-playground"), {
    ssr: false
})
