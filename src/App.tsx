import { useState, useEffect, useCallback, useRef } from 'react'
import './App.css'
import type { View, Task } from './types'
import HomeView from './components/HomeView'
import TimerView from './components/TimerView'
import TasksView from './components/TasksView'
import CalendarView from './components/CalendarView'
import SettingsView from './components/SettingsView'

function playChime() {
  try {
    const ctx = new AudioContext()
    const notes = [523.25, 659.25, 783.99]
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq
      gain.gain.setValueAtTime(0.18, ctx.currentTime + i * 0.12)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.55)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(ctx.currentTime + i * 0.12)
      osc.stop(ctx.currentTime + i * 0.12 + 0.6)
    })
  } catch {}
}

export default function App() {
  const [view, setView] = useState<View>('main')

  const [notifications, setNotifications] = useState(
    () => localStorage.getItem('meow-notif') !== 'false'
  )
  const [soundOn, setSoundOn] = useState(
    () => localStorage.getItem('meow-sound') !== 'false'
  )

  const [running, setRunning] = useState(false)
  const [remainingMs, setRemainingMs] = useState(0)
  const endTimeRef = useRef<number | null>(null)
  const [showTimerDone, setShowTimerDone] = useState(false)

  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem('meow-tasks')
      if (saved) return JSON.parse(saved)
    } catch {}
    return Array.from({ length: 6 }, (_, i) => ({ id: i, text: '', done: false }))
  })

  const [monthLabel, setMonthLabel] = useState(() => {
    const d = new Date()
    return d.toLocaleString('en', { month: 'long', year: 'numeric' })
  })

  useEffect(() => {
    localStorage.setItem('meow-notif', String(notifications))
  }, [notifications])

  useEffect(() => {
    localStorage.setItem('meow-sound', String(soundOn))
  }, [soundOn])

  useEffect(() => {
    localStorage.setItem('meow-tasks', JSON.stringify(tasks))
  }, [tasks])

  const onTimerComplete = useCallback(() => {
    setShowTimerDone(true)
    setRunning(false)
    endTimeRef.current = null
    setRemainingMs(0)
    setView('main')
    if (soundOn) playChime()
    if (notifications && 'Notification' in window && Notification.permission === 'granted') {
      new Notification('The Meowmatory', {
        body: "Timer finished! Time for a break 🐱",
        icon: '/icon.png',
      })
    }
  }, [soundOn, notifications])

  // Runs even when you're on Tasks / Calendar / Settings
  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      if (!endTimeRef.current) return
      const left = Math.max(0, endTimeRef.current - Date.now())
      setRemainingMs(left)
      if (left <= 0) {
        window.clearInterval(id)
        onTimerComplete()
      }
    }, 200)
    return () => window.clearInterval(id)
  }, [running, onTimerComplete])

  function navigate(next: View) {
    if (next === 'settings' && 'Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
    setView(next)
  }

  const isTimer = view === 'timer-start' || view === 'timer-running'
  const isPopup = view === 'tasks' || view === 'calendar' || view === 'settings'

  return (
    <div className="app-root">
      {(view === 'main' || isPopup) && (
        <HomeView
          view={view}
          running={running}
          onNavigate={navigate}
        />
      )}

      {isTimer && (
        <TimerView
          view={view}
          setView={navigate}
          running={running}
          setRunning={setRunning}
          remainingMs={remainingMs}
          setRemainingMs={setRemainingMs}
          endTimeRef={endTimeRef}
          soundOn={soundOn}
          notifications={notifications}
          onTimerComplete={onTimerComplete}
        />
      )}

      {view === 'tasks' && (
        <TasksView
          tasks={tasks}
          setTasks={setTasks}
          onClose={() => setView('main')}
        />
      )}

      {view === 'calendar' && (
        <CalendarView
          monthLabel={monthLabel}
          setMonthLabel={setMonthLabel}
          onClose={() => setView('main')}
        />
      )}

      {view === 'settings' && (
        <SettingsView
          notifications={notifications}
          setNotifications={setNotifications}
          soundOn={soundOn}
          setSoundOn={setSoundOn}
          onClose={() => setView('main')}
        />
      )}

      {showTimerDone && (
        <div className="timer-done-overlay" onClick={() => setShowTimerDone(false)}>
          <div className="timer-done-card" onClick={(e) => e.stopPropagation()}>
            <p>Time's up!</p>
            <p className="sub">Nice work 🐱</p>
            <button type="button" onClick={() => setShowTimerDone(false)}>OK</button>
          </div>
        </div>
      )}
    </div>
  )
}