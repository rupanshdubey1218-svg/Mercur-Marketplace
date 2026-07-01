"use client"

import { useState } from "react"

declare global {
  interface Window {
    webkitSpeechRecognition: any
    SpeechRecognition: any
  }
}

export default function VoiceSearchBox() {
  const [listening, setListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [message, setMessage] = useState("")

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = "en-IN"
    window.speechSynthesis.speak(utterance)
  }

  const startListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition

  console.log("SpeechRecognition =", SpeechRecognition)

    if (!SpeechRecognition) {
      setMessage("Voice search is not supported in this browser.")
      return
    }

    const recognition = new SpeechRecognition()
    recognition.lang = "en-IN"
    recognition.interimResults = false
    recognition.continuous = false

    recognition.onstart = () => {
      setListening(true)
      setMessage("Listening...")
    }

    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript
      setTranscript(text)
      setMessage(`You said: ${text}`)
      speak(`Searching for ${text}`)
      window.location.href = `/in/store?query=${encodeURIComponent(text)}`
    }

    recognition.onerror = (event: any) => {
      console.error("Speech Recognition Error:", event)

      setListening(false)

      setMessage(
       `Speech error: ${event.error || "Unknown error"}`
      )
    }

    recognition.onend = () => setListening(false)

    recognition.start()
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <h3 className="text-lg font-semibold">Voice Search</h3>
      <p className="mt-1 text-sm text-gray-500">
        Search products using your voice.
      </p>

      <button
        onClick={startListening}
        className="mt-4 rounded-full bg-black px-5 py-3 text-white hover:bg-gray-800"
      >
        {listening ? "Listening..." : "🎤 Start Voice Search"}
      </button>

      {transcript && (
        <p className="mt-3 text-sm">
          <strong>You said:</strong> {transcript}
        </p>
      )}

      {message && <p className="mt-2 text-sm text-gray-600">{message}</p>}
    </div>
  )
}
