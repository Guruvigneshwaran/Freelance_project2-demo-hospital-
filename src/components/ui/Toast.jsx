import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle, XCircle, X } from 'lucide-react'
import { useEffect } from 'react'

export default function Toast({ message, type = 'success', onClose, duration = 5000 }) {
  useEffect(() => {
    const t = setTimeout(onClose, duration)
    return () => clearTimeout(t)
  }, [onClose, duration])

  const isSuccess = type === 'success'

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0,  scale: 1     }}
        exit={{    opacity: 0, y: 20,  scale: 0.95  }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="fixed bottom-6 right-6 z-[9999] flex items-start gap-3 rounded-2xl bg-white shadow-[0_8px_40px_rgba(0,0,0,0.15)] border border-slate-100 p-4 pr-5 max-w-sm w-full"
        role="alert"
        aria-live="assertive"
      >
        <div className={`mt-0.5 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${isSuccess ? 'bg-emerald-50' : 'bg-red-50'}`}>
          {isSuccess
            ? <CheckCircle className="text-emerald-500" size={18} />
            : <XCircle    className="text-red-500"     size={18} />
          }
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-heading font-semibold text-dark text-sm">{isSuccess ? 'Success!' : 'Error'}</p>
          <p className="text-slate-500 text-sm mt-0.5 leading-relaxed">{message}</p>
        </div>
        <button
          onClick={onClose}
          className="flex-shrink-0 text-slate-400 hover:text-slate-600 transition-colors mt-0.5"
          aria-label="Close notification"
        >
          <X size={16} />
        </button>
      </motion.div>
    </AnimatePresence>
  )
}
