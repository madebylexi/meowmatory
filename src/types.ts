export type View = 'main' | 'timer-start' | 'timer-running' | 'tasks' | 'calendar' | 'settings'

export type Task = {
  id: number
  text: string
  done: boolean
}

export type SettingsState = {
  name: string
  notifications: boolean
  soundOn: boolean
}

declare global {
  interface Window {
    electronAPI?: {
      minimize: () => void
      maximize: () => void
      close: () => void
    }
  }
}

export {}
