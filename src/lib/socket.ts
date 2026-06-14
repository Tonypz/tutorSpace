import { io, Socket } from 'socket.io-client'

const NEXT_PUBLIC_SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3000'

export function createSocket(): Socket {
  return io(NEXT_PUBLIC_SOCKET_URL, {
    autoConnect: false,
  })
}
