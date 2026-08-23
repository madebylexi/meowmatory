import { useState, useEffect } from 'react'
import calendarBg from '../assets/calendar.png'

type Props = {
  monthLabel: string
  setMonthLabel: (v: string) => void
  onClose: () => void
}

type DayNotes = Record<number, string>

export default function CalendarView({ monthLabel, setMonthLabel, onClose }: Props) {
  const [notes, setNotes] = useState<DayNotes>(() => {
    try {
      const saved = localStorage.getItem('meow-cal-notes')
      if (saved) return JSON.parse(saved)
    } catch {}
    return {}
  })

  useEffect(() => {
    localStorage.setItem('meow-cal-notes', JSON.stringify(notes))
  }, [notes])

  function setDay(day: number, text: string) {
    setNotes((prev) => ({ ...prev, [day]: text }))
  }

  const days = Array.from({ length: 31 }, (_, i) => i + 1)

  return (
    <div className="popup calendar-popup">
      <img src={calendarBg} alt="Calendar" className="popup-bg" draggable={false} />
      <button type="button" className="popup-close" title="Close" onClick={onClose} />

      <input
        className="month-input"
        value={monthLabel}
        onChange={(e) => setMonthLabel(e.target.value)}
        placeholder="August 2026"
      />

      <div className="cal-grid">
        {days.map((day) => (
          <textarea
            key={day}
            className={`cal-day day-${day}`}
            value={notes[day] || ''}
            onChange={(e) => setDay(day, e.target.value)}
            rows={2}
          />
        ))}
      </div>
    </div>
  )
}