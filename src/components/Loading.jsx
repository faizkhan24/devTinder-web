import React from 'react'

const Loading = () => {
  const bgPage = "var(--background)"
  const textColor = "var(--text-primary)"
  const borderColor = "var(--muted-gray)"
  const borderTopColor = "var(--primary-red)"

  return (
    <div
      className="flex justify-center items-center min-h-screen"
      style={{ backgroundColor: bgPage }}
    >
      <div className="flex flex-col items-center gap-4" style={{ color: textColor }}>
        <div
          className="w-16 h-16 rounded-full animate-spin border-4"
          style={{ borderColor: borderColor, borderTopColor: borderTopColor }}
        ></div>
        <p className="text-lg font-medium">Loading...</p>
      </div>
    </div>
  )
}

export default Loading
