"use client"

import { useState, useRef, useCallback, useEffect } from "react"

export type AudioRecorderState = "idle" | "recording" | "paused" | "processing" | "error"

interface UseAudioRecorderReturn {
    state: AudioRecorderState
    duration: number
    recordingBlob: Blob | null
    startRecording: () => Promise<void>
    pauseRecording: () => void
    resumeRecording: () => void
    stopRecording: () => void
    clearRecording: () => void
    error: string | null
}

export function useAudioRecorder(): UseAudioRecorderReturn {
    const [state, setState] = useState<AudioRecorderState>("idle")
    const [duration, setDuration] = useState(0)
    const [recordingBlob, setRecordingBlob] = useState<Blob | null>(null)
    const [error, setError] = useState<string | null>(null)

    const mediaRecorderRef = useRef<MediaRecorder | null>(null)
    const chunksRef = useRef<Blob[]>([])
    const timerRef = useRef<number | null>(null)
    const startTimeRef = useRef<number | null>(null)
    const pausedDurationRef = useRef<number>(0)
    const lastPauseTimeRef = useRef<number | null>(null)

    // Format utility isn't strictly needed here as UI can handle time formatting,
    // but we track pure milliseconds or seconds for precision.

    const _updateTimer = useCallback(() => {
        if (state !== "recording" || !startTimeRef.current) return

        const now = Date.now()
        const activeTime = now - startTimeRef.current - pausedDurationRef.current
        setDuration(Math.floor(activeTime / 1000))

        timerRef.current = requestAnimationFrame(_updateTimer)
    }, [state])

    useEffect(() => {
        if (state === "recording") {
            timerRef.current = requestAnimationFrame(_updateTimer)
        } else if (timerRef.current) {
            cancelAnimationFrame(timerRef.current)
        }

        return () => {
            if (timerRef.current) cancelAnimationFrame(timerRef.current)
        }
    }, [state, _updateTimer])

    const startRecording = useCallback(async () => {
        try {
            setError(null)
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
            const mediaRecorder = new MediaRecorder(stream, {
                // Prefer webm/opus, but let browser fallback if needed
                mimeType: MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus' : ''
            })

            chunksRef.current = []

            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) chunksRef.current.push(e.data)
            }

            mediaRecorder.onstop = () => {
                const mimeType = mediaRecorder.mimeType || 'audio/webm'
                const blob = new Blob(chunksRef.current, { type: mimeType })
                setRecordingBlob(blob)

                // Stop all tracks to release microphone
                stream.getTracks().forEach(track => track.stop())
            }

            mediaRecorderRef.current = mediaRecorder
            mediaRecorder.start(100) // Timeslice for frequent data chunks

            setState("recording")
            startTimeRef.current = Date.now()
            pausedDurationRef.current = 0
            setDuration(0)

        } catch (err: any) {
            console.error("Error accessing microphone:", err)
            setError(err.message || "Failed to access microphone. Please ensure permissions are granted.")
            setState("error")
        }
    }, [])

    const pauseRecording = useCallback(() => {
        if (mediaRecorderRef.current && state === "recording") {
            mediaRecorderRef.current.pause()
            setState("paused")
            lastPauseTimeRef.current = Date.now()
        }
    }, [state])

    const resumeRecording = useCallback(() => {
        if (mediaRecorderRef.current && state === "paused") {
            mediaRecorderRef.current.resume()
            setState("recording")
            if (lastPauseTimeRef.current) {
                pausedDurationRef.current += Date.now() - lastPauseTimeRef.current
                lastPauseTimeRef.current = null
            }
        }
    }, [state])

    const stopRecording = useCallback(() => {
        if (mediaRecorderRef.current && (state === "recording" || state === "paused")) {
            mediaRecorderRef.current.stop()
            setState("processing") // Intermediate state until UI handles the blob

            // Clean up timer
            if (timerRef.current) cancelAnimationFrame(timerRef.current)
        }
    }, [state])

    const clearRecording = useCallback(() => {
        setRecordingBlob(null)
        setState("idle")
        setDuration(0)
        chunksRef.current = []
        startTimeRef.current = null
        pausedDurationRef.current = 0
        lastPauseTimeRef.current = null
        setError(null)
    }, [])

    return {
        state,
        duration,
        recordingBlob,
        startRecording,
        pauseRecording,
        resumeRecording,
        stopRecording,
        clearRecording,
        error
    }
}
