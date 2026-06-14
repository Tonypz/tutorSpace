'use client'

import { useEffect, useRef, useState } from 'react'
import { createSocket } from '@/lib/socket'

interface SessionPageProps {
  params: { id: string }
}

export default function SessionPage({ params }: SessionPageProps) {
  const [messages, setMessages] = useState<{ senderId: string; content: string; createdAt: string }[]>([])
  const [input, setInput] = useState('')
  const jitsiRef = useRef<HTMLDivElement>(null)
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const socket = createSocket()
    socket.auth = { sessionId: params.id, userId: 'current-user' }
    socket.connect()

    socket.on('chat:message', (msg) => {
      setMessages((prev) => [...prev, msg])
    })

    return () => { socket.disconnect() }
  }, [params.id])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = () => {
    if (!input.trim()) return
    const socket = createSocket()
    socket.emit('chat:message', { senderId: 'current-user', content: input })
    setInput('')
  }

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      <div className="flex flex-1 overflow-hidden">
        {/* Video + Whiteboard area */}
        <div className="flex-1 flex flex-col">
          {/* Jitsi Video */}
          <div ref={jitsiRef} className="h-1/2 bg-black" id="jitsi-container" />

          {/* Whiteboard placeholder */}
          <div className="h-1/2 bg-white border-t border-gray-700 flex items-center justify-center">
            <p className="text-gray-400">Whiteboard (tldraw) — в разработке</p>
          </div>
        </div>

        {/* Chat sidebar */}
        <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
          <div className="p-3 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900">Чат занятия</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {messages.map((msg, i) => (
              <div key={i} className="text-sm">
                <span className="font-medium text-indigo-600">{msg.senderId.slice(0, 8)}</span>
                <span className="text-gray-700 ml-2">{msg.content}</span>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
          <div className="p-3 border-t border-gray-200 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Сообщение..."
              className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              onClick={sendMessage}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-white text-sm font-medium hover:bg-indigo-700 transition"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
