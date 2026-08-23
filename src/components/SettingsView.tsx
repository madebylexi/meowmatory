import settingsOn from '../assets/settings_toggle_on.png'
import settingsOff from '../assets/settings_toggle_off.png'

type Props = {
  notifications: boolean
  setNotifications: (v: boolean) => void
  soundOn: boolean
  setSoundOn: (v: boolean) => void
  onClose: () => void
}

export default function SettingsView({
  notifications,
  setNotifications,
  soundOn,
  setSoundOn,
  onClose,
}: Props) {
  const bg = notifications || soundOn ? settingsOn : settingsOff

  return (
    <div className="popup settings-popup">
      <img src={bg} alt="Settings" className="popup-bg" draggable={false} />
      <button type="button" className="popup-close" title="Close" onClick={onClose} />

      <button
        type="button"
        className="toggle notif-toggle"
        title="Notifications"
        onClick={() => setNotifications(!notifications)}
      />
      <button
        type="button"
        className="toggle sound-toggle"
        title="Sound"
        onClick={() => setSoundOn(!soundOn)}
      />
    </div>
  )
}