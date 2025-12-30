export function GrainOverlay() {
  return (
    <div className="fixed inset-0 z-[100] pointer-events-none overflow-hidden opacity-[0.4] mix-blend-overlay">
      <div className="grain-noise absolute inset-[-200%] w-[400%] h-[400%]" />
    </div>
  )
}
