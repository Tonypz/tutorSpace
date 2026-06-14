import { Server as HTTPServer } from 'http'
import { Server as SocketIOServer } from 'socket.io'

export function initSocketIO(httpServer: HTTPServer) {
  const io = new SocketIOServer(httpServer, {
    cors: { origin: '*', methods: ['GET', 'POST'] },
  })

  const whiteboardRooms = new Map<string, Set<string>>()

  io.on('connection', (socket) => {
    const { sessionId, userId } = socket.handshake.query as {
      sessionId?: string
      userId?: string
    }

    if (!sessionId || !userId) {
      socket.disconnect()
      return
    }

    const room = `session:${sessionId}`
    socket.join(room)

    if (!whiteboardRooms.has(sessionId)) {
      whiteboardRooms.set(sessionId, new Set())
    }
    whiteboardRooms.get(sessionId)!.add(userId)

    io.to(room).emit('users:update', {
      sessionId,
      users: Array.from(whiteboardRooms.get(sessionId)!),
    })

    socket.on('whiteboard:update', (data: { ops: unknown[] }) => {
      socket.to(room).emit('whiteboard:update', data)
    })

    socket.on('chat:message', (data: { senderId: string; content: string }) => {
      io.to(room).emit('chat:message', {
        senderId: data.senderId,
        content: data.content,
        createdAt: new Date().toISOString(),
      })
    })

    socket.on('disconnect', () => {
      whiteboardRooms.get(sessionId)?.delete(userId)
      if (whiteboardRooms.get(sessionId)?.size === 0) {
        whiteboardRooms.delete(sessionId)
      }
      io.to(room).emit('users:update', {
        sessionId,
        users: Array.from(whiteboardRooms.get(sessionId) || []),
      })
    })
  })

  return io
}
