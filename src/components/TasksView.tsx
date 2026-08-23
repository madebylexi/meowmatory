import tasksUnchecked from '../assets/task_bar_unchecked.png'
import type { Task } from '../types'

type Props = {
  tasks: Task[]
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>
  onClose: () => void
}

export default function TasksView({ tasks, setTasks, onClose }: Props) {
  function toggle(id: number) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function setText(id: number, text: string) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)))
  }

  return (
    <div className="popup tasks-popup">
      <img src={tasksUnchecked} alt="Tasks" className="popup-bg" draggable={false} />
      <button type="button" className="popup-close" title="Close" onClick={onClose} />
      <div className="task-slots">
        {tasks.map((task) => (
          <div key={task.id} className={`task-slot slot-${task.id}`}>
            <button
              type="button"
              className="check"
              title={task.done ? 'Mark incomplete' : 'Mark done'}
              onClick={() => toggle(task.id)}
            >
              {task.done ? '✓' : ''}
            </button>
            <textarea
              value={task.text}
              placeholder="type task…"
              maxLength={60}
              rows={2}
              onChange={(e) => setText(task.id, e.target.value)}
            />
          </div>
        ))}
      </div>
    </div>
  )
}