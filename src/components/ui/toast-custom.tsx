import React, { useState } from 'react'
import { CheckCircle, AlertCircle, Info, AlertTriangle, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

type ToastType = 'success' | 'error' | 'info' | 'warning'

interface Toast {
  id: string
  type: ToastType
  title: string
  description?: string
  duration?: number
  action?: {
    label: string
    onClick: () => void
  }
}

const toastIcons = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
  warning: AlertTriangle,
}

const toastStyles = {
  success: 'border-green-200 bg-green-50 dark:bg-green-950 text-green-800 dark:text-green-200',
  error: 'border-red-200 bg-red-50 dark:bg-red-950 text-red-800 dark:text-red-200',
  info: 'border-blue-200 bg-blue-50 dark:bg-blue-950 text-blue-800 dark:text-blue-200',
  warning: 'border-yellow-200 bg-yellow-50 dark:bg-yellow-950 text-yellow-800 dark:text-yellow-200',
}

class ToastManager {
  private toasts: Toast[] = []
  private listeners: ((toasts: Toast[]) => void)[] = []

  subscribe(listener: (toasts: Toast[]) => void) {
    this.listeners.push(listener)
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener)
    }
  }

  private notify() {
    this.listeners.forEach(listener => listener([...this.toasts]))
  }

  show(toast: Omit<Toast, 'id'>) {
    const id = Date.now().toString()
    const newToast: Toast = { ...toast, id }
    
    this.toasts.push(newToast)
    this.notify()

    // Auto remove after duration
    const duration = toast.duration ?? 5000
    if (duration > 0) {
      setTimeout(() => {
        this.remove(id)
      }, duration)
    }

    return id
  }

  remove(id: string) {
    this.toasts = this.toasts.filter(t => t.id !== id)
    this.notify()
  }

  clear() {
    this.toasts = []
    this.notify()
  }
}

export const toastManager = new ToastManager()

// Individual Toast Component
interface ToastComponentProps {
  toast: Toast
  onRemove: (id: string) => void
}

function ToastComponent({ toast, onRemove }: ToastComponentProps) {
  const Icon = toastIcons[toast.type]

  return (
    <div
      className={cn(
        'relative flex w-full items-start gap-3 rounded-lg border p-4 shadow-lg transition-all',
        toastStyles[toast.type]
      )}
    >
      <Icon className="h-5 w-5 flex-shrink-0 mt-0.5" />
      
      <div className="flex-1 space-y-1">
        <h4 className="font-medium text-sm">{toast.title}</h4>
        {toast.description && (
          <p className="text-sm opacity-90">{toast.description}</p>
        )}
        {toast.action && (
          <Button
            variant="outline"
            size="sm"
            onClick={toast.action.onClick}
            className="mt-2 h-7 text-xs"
          >
            {toast.action.label}
          </Button>
        )}
      </div>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => onRemove(toast.id)}
        className="h-6 w-6 p-0 opacity-70 hover:opacity-100"
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  )
}

// Toast Container Component
export function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([])

  React.useEffect(() => {
    return toastManager.subscribe(setToasts)
  }, [])

  if (toasts.length === 0) return null

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 w-full max-w-sm">
      {toasts.map((toast) => (
        <ToastComponent
          key={toast.id}
          toast={toast}
          onRemove={toastManager.remove.bind(toastManager)}
        />
      ))}
    </div>
  )
}

// Toast Hook
export function useToast() {
  const showToast = (toast: Omit<Toast, 'id'>) => {
    return toastManager.show(toast)
  }

  const success = (title: string, description?: string, options?: Partial<Toast>) => {
    return showToast({ type: 'success', title, description, ...options })
  }

  const error = (title: string, description?: string, options?: Partial<Toast>) => {
    return showToast({ type: 'error', title, description, ...options })
  }

  const info = (title: string, description?: string, options?: Partial<Toast>) => {
    return showToast({ type: 'info', title, description, ...options })
  }

  const warning = (title: string, description?: string, options?: Partial<Toast>) => {
    return showToast({ type: 'warning', title, description, ...options })
  }

  return {
    showToast,
    success,
    error,
    info,
    warning,
    remove: toastManager.remove.bind(toastManager),
    clear: toastManager.clear.bind(toastManager),
  }
}