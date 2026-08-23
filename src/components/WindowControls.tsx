type Props = {
  /** When true, X goes back to home instead of quitting the app */
  isPopup?: boolean
  onClosePopup?: () => void
}

export default function WindowControls({ isPopup = false, onClosePopup }: Props) {
  function handleClose() {
    if (isPopup && onClosePopup) {
      onClosePopup()
      return
    }
    // Desktop app
    if (window.electronAPI?.close) {
      window.electronAPI.close()
      return
    }
    // Browser fallback
    window.close()
  }

  function handleMinimize() {
    window.electronAPI?.minimize?.()
  }

  function handleMaximize() {
    window.electronAPI?.maximize?.()
  }

  return (
    <>
      <button
        type="button"
        className="ctrl minimize"
        title="Minimize"
        aria-label="Minimize"
        onClick={handleMinimize}
      />
      <button
        type="button"
        className="ctrl maximize"
        title="Maximize"
        aria-label="Maximize"
        onClick={handleMaximize}
      />
      <button
        type="button"
        className="ctrl close"
        title={isPopup ? 'Close' : 'Close app'}
        aria-label="Close"
        onClick={handleClose}
      />
    </>
  )
}
