import { useState, useEffect } from 'react'
import startTimerBg from '../assets/start_timer.png'
import timerProgressBg from '../assets/timer_in_progress.png'
import WindowControls from './WindowControls'
import Sidebar from './Sidebar'
import type { View } from '../types'

const MAX_MS = 24 * 60 * 60 * 1000

function parseDuration(raw: string): number | null {
  const s = raw.trim()
  if (!s) return null
  if (/^\d+(\.\d+)?$/.test(s)) {
    const mins = parseFloat(s)
    if (!mins || mins <= 0) return null
    const ms = mins * 60 * 1000
    return ms > MAX_MS ? null : ms
  }
  const parts = s.split(':').map((p) => p.trim())
  if (parts.length === 2 || parts.length === 3) {
    const nums = parts.map(Number)
    if (nums.some((n) => Number.isNaN(n) || n < 0)) return null
    let h = 0, m = 0, sec = 0
    if (parts.length === 2) [h, m] = nums
    else [h, m, sec] = nums
    if (m >= 60 || sec >= 60 || h > 24) return null
    const ms = ((h * 60 + m) * 60 + sec) * 1000
    if (ms <= 0 || ms > MAX_MS) return null
    return ms
  }
  return null
}

function formatTime(ms: number) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000))
  const h = Math.floor(totalSec / 3600)
  const m = Math.floor((totalSec % 3600) / 60)
  const s = totalSec % 60
  if (h > 0) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

type Props = {
  view: 'timer-start' | 'timer-running'
  setView: (v: View) => void
  running: boolean
  setRunning: (r: boolean) => void
  remainingMs: number
  setRemainingMs: (ms: number) => void
  endTimeRef: React.MutableRefObject<number | null>
  soundOn: boolean
  notifications: boolean
  onTimerComplete: () => void
}

export default function TimerView({
  view,
  setView,
  running,
  setRunning,
  remainingMs,
  setRemainingMs,
  endTimeRef,
  onTimerComplete,
}: Props) {
  const [timeInput, setTimeInput] = useState('')
  const [inputError, setInputError] = useState(false)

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
  }, [running, endTimeRef, setRemainingMs, onTimerComplete])

  function startTimer() {
    const ms = parseDuration(timeInput)
    if (ms === null) {
      setInputError(true)
      return
    }
    setInputError(false)
    setRemainingMs(ms)
    endTimeRef.current = Date.now() + ms
    setRunning(true)
    setView('timer-running')
  }

  function restartTimer() {
    setRunning(false)
    endTimeRef.current = null
    setRemainingMs(0)
    setTimeInput('')
    setInputError(false)
    setView('timer-start')
  }

  function fastForward10() {
    if (remainingMs <= 0) return
    const newLeft = Math.max(0, Math.floor(remainingMs * 0.9))
    setRemainingMs(newLeft)
    if (running) {
      endTimeRef.current = Date.now() + newLeft
    }
    if (newLeft <= 0) onTimerComplete()
  }

  function togglePause() {
    if (running) {
      setRunning(false)
      endTimeRef.current = null
    } else if (remainingMs > 0) {
      endTimeRef.current = Date.now() + remainingMs
      setRunning(true)
    }
  }

  const bg = view === 'timer-start' ? startTimerBg : timerProgressBg

  return (
    <div className="window">
      <img src={bg} alt="" className="bg" draggable={false} />
      <WindowControls />
      <Sidebar view={view} running={running} onNavigate={setView} />

      {view === 'timer-start' && (
        <div className="monitor-area start">
          <input
            className={`timer-input ${inputError ? 'error' : ''}`}
            type="text"
            inputMode="numeric"
            placeholder="25 or 1:30"
            maxLength={8}
            value={timeInput}
            onChange={(e) => {
              setTimeInput(e.target.value)
              setInputError(false)
            }}
            onKeyDown={(e) => e.key === 'Enter' && startTimer()}
            autoFocus
          />
          <button type="button" className="start-btn" onClick={startTimer} title="Start timer" />
          {inputError && (
            <span className="timer-hint">Minutes (25) or h:mm — max 24h</span>
          )}
        </div>
      )}

      {view === 'timer-running' && (
        <div className="monitor-area running">
          <div className="timer-display">{formatTime(remainingMs)}</div>
          <button
            type="button"
            className="pause-btn"
            onClick={togglePause}
            title={running ? 'Pause' : 'Resume'}
          />
          <button type="button" className="restart-btn" onClick={restartTimer} title="Restart" />
          <button type="button" className="ff-btn" onClick={fastForward10} title="Fast-forward 10%" />
        </div>
      )}
    </div>
  )
}