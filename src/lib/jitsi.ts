const JITSI_DOMAIN = process.env.NEXT_PUBLIC_JITSI_DOMAIN || 'meet.jit.si'

interface JitsiOptions {
  roomName: string
  displayName: string
  parentNode: HTMLElement
  width?: string | number
  height?: string | number
  configOverwrite?: Record<string, unknown>
}

export function getJitsiUrl(roomName: string): string {
  return `https://${JITSI_DOMAIN}/${roomName}`
}

export function initJitsi(options: JitsiOptions) {
  if (typeof window === 'undefined' || !(window as any).JitsiMeetExternalAPI) {
    console.warn('Jitsi Meet External API not loaded')
    return null
  }

  const { JitsiMeetExternalAPI } = window as any
  return new JitsiMeetExternalAPI(JITSI_DOMAIN, {
    roomName: options.roomName,
    parentNode: options.parentNode,
    width: options.width || '100%',
    height: options.height || '100%',
    configOverwrite: {
      startWithAudioMuted: false,
      startWithVideoMuted: false,
      ...options.configOverwrite,
    },
    userInfo: {
      displayName: options.displayName,
    },
  })
}

export function loadJitsiScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') return reject('Server-side')
    if ((window as any).JitsiMeetExternalAPI) return resolve()

    const script = document.createElement('script')
    script.src = `https://${JITSI_DOMAIN}/external_api.js`
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => reject('Failed to load Jitsi script')
    document.head.appendChild(script)
  })
}
