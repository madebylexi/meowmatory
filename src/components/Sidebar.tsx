import type { View } from '../types'

type Props = {
  view: View
  running: boolean
  onNavigate: (view: View) => void
}

export default function Sidebar({ view, running, onNavigate }: Props) {
  return (
    <nav className="sidebar" aria-label="Main">
      <button
        type="button"
        className={`nav timer ${view === 'timer-start' || view === 'timer-running' ? 'active' : ''}`}
        title="Timer"
        onClick={() => onNavigate(running ? 'timer-running' : 'timer-start')}
      />
      <button
        type="button"
        className={`nav tasks ${view === 'tasks' ? 'active' : ''}`}
        title="Tasks"
        onClick={() => onNavigate('tasks')}
      />
      <button
        type="button"
        className={`nav calendar ${view === 'calendar' ? 'active' : ''}`}
        title="Calendar"
        onClick={() => onNavigate('calendar')}
      />
      <button
        type="button"
        className={`nav settings ${view === 'settings' ? 'active' : ''}`}
        title="Settings"
        onClick={() => onNavigate('settings')}
      />
    </nav>
  )
}
