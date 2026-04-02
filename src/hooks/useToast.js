import { useState, useCallback } from 'react'

export const useToast = () => {
  const [toast, setToast] = useState({
    visible: false,
    message: '',
    type: 'success'
  })

  const showToast = useCallback((message, type = 'success', duration = 3000) => {
    setToast({ visible: true, message, type })
    setTimeout(() => {
      setToast({ visible: false, message: '', type: 'success' })
    }, duration)
  }, [])

  const ToastComponent = () => {
    if (!toast.visible) return null
    
    return (
      <div className={`fixed bottom-4 right-4 z-50 px-4 py-2 rounded-lg shadow-lg text-white animate-slide-up
        ${toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
        {toast.message}
      </div>
    )
  }

  return { showToast, ToastComponent }
}