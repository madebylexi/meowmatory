import mainBg from '../assets/main_default_background.png'
import WindowControls from './WindowControls'
import Sidebar from './Sidebar'
import type { View } from '../types'

type Props = {
  view: View
  running: boolean
  onNavigate: (v: View) => void
}

export default function HomeView({
  view,
  running,
  onNavigate,
}: Props) {
  return (
    <div className="window">
      <img src={mainBg} alt="" className="bg" draggable={false} />
      <WindowControls />
      <Sidebar view={view} running={running} onNavigate={onNavigate} />
    </div>
  )
}