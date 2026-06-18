import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User, Phone, Mail, Calendar, Clock, MessageSquare,
  ChevronDown, Loader2, CheckCircle, AlertCircle,
} from 'lucide-react'
import { TIME_SLOTS } from '../../utils/constants'
import Toast from '../ui/Toast'
import { staggerContainer, fadeUp } from '../../utils/animations'

const INITIAL = {
  name: '', phone: '', email: '', age: '', gender: '',
  consultationType: 'in-clinic', date: '', timeSlot: '', message: '',
}

const ERRORS_INIT = {}

function validate(data) {
  const errs = {}
  if (!data.name.trim())                                       errs.name  = 'Full name is required'
  if (!/^[6-9]\d{9}$/.test(data.phone.replace(/\s/g, '')))   errs.phone = 'Enter a valid 10-digit mobile number'
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = 'Enter a valid email address'
  if (!data.age || isNaN(data.age) || +data.age < 1 || +data.age > 120) errs.age = 'Enter a valid age (1–120)'
  if (!data.gender)     errs.gender   = 'Please select gender'
  if (!data.date)       errs.date     = 'Please select a date'
  if (!data.timeSlot)   errs.timeSlot = 'Please select a time slot'
  return errs
}

function Field({ label, icon: Icon, error, children, required }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-dark">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        {Icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none z-10">
            <Icon size={15} />
          </div>
        )}
        {children}
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0  }}
            exit={{    opacity: 0, y: -4  }}
            className="flex items-center gap-1.5 text-red-500 text-xs"
          >
            <AlertCircle size={11} />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

// Minimum booking date = today
function today() {
  return new Date().toISOString().split('T')[0]
}

export default function AppointmentForm() {
  const [form,    setForm]    = useState(INITIAL)
  const [errors,  setErrors]  = useState(ERRORS_INIT)
  const [loading, setLoading] = useState(false)
  const [toast,   setToast]   = useState(null)
  const [success, setSuccess] = useState(false)

  const set = (k) => (e) => {
    setForm(f => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors(er => ({ ...er, [k]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) { setErrors(errs); return }

    setLoading(true)
    // Simulate API call
    await new Promise(r => setTimeout(r, 1800))
    setLoading(false)
    setSuccess(true)
    setToast({ message: `Appointment request for ${form.name} on ${form.date} at ${form.timeSlot} received! We'll confirm shortly.`, type: 'success' })
    setForm(INITIAL)
    setErrors(ERRORS_INIT)
  }

  const inputCls = (field) =>
    `input-field pl-10 ${errors[field] ? 'border-red-400 focus:border-red-400 focus:ring-red-100' : ''}`

  if (success && !loading) {
    return (
      <>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="card border border-emerald-100 bg-emerald-50/50 p-10 text-center"
        >
          <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-5">
            <CheckCircle size={36} className="text-emerald-500" />
          </div>
          <h3 className="font-heading font-bold text-2xl text-dark mb-2">Appointment Requested!</h3>
          <p className="text-slate-500 leading-relaxed mb-6 max-w-sm mx-auto">
            Thank you! Your appointment request has been submitted. Our team will call you within 24 hours to confirm your slot.
          </p>
          <button
            onClick={() => setSuccess(false)}
            className="btn-primary"
          >
            Book Another
          </button>
        </motion.div>
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </>
    )
  }

  return (
    <>
      <motion.form
        variants={staggerContainer(0.06)}
        initial="hidden"
        animate="visible"
        onSubmit={handleSubmit}
        noValidate
        aria-label="Appointment booking form"
        className="card border border-slate-100 p-6 md:p-8 space-y-5"
      >
        <motion.div variants={fadeUp}>
          <h2 className="font-heading font-bold text-xl md:text-2xl text-dark mb-1">Book Your Appointment</h2>
          <p className="text-slate-500 text-sm">Fill in the details below and we'll confirm your slot.</p>
        </motion.div>

        {/* Consultation type */}
        <motion.div variants={fadeUp} className="space-y-1.5">
          <label className="block text-sm font-medium text-dark">
            Consultation Type <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { val: 'in-clinic', label: 'In-Clinic Visit' },
              { val: 'video',     label: 'Video Consult'   },
            ].map(({ val, label }) => (
              <label
                key={val}
                className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                  form.consultationType === val
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-slate-200 hover:border-slate-300 text-slate-600'
                }`}
              >
                <input
                  type="radio"
                  name="consultationType"
                  value={val}
                  checked={form.consultationType === val}
                  onChange={set('consultationType')}
                  className="w-4 h-4 text-primary-600 accent-primary-600"
                />
                <span className="text-sm font-medium">{label}</span>
              </label>
            ))}
          </div>
        </motion.div>

        {/* Name & Phone */}
        <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Full Name" icon={User} error={errors.name} required>
            <input
              type="text"
              placeholder="Your full name"
              value={form.name}
              onChange={set('name')}
              className={inputCls('name')}
              autoComplete="name"
            />
          </Field>
          <Field label="Mobile Number" icon={Phone} error={errors.phone} required>
            <input
              type="tel"
              placeholder="10-digit mobile number"
              value={form.phone}
              onChange={set('phone')}
              className={inputCls('phone')}
              autoComplete="tel"
              maxLength={10}
            />
          </Field>
        </motion.div>

        {/* Email & Age */}
        <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Email Address" icon={Mail} error={errors.email}>
            <input
              type="email"
              placeholder="your@email.com (optional)"
              value={form.email}
              onChange={set('email')}
              className={inputCls('email')}
              autoComplete="email"
            />
          </Field>
          <Field label="Age" icon={User} error={errors.age} required>
            <input
              type="number"
              placeholder="Your age"
              value={form.age}
              onChange={set('age')}
              className={inputCls('age')}
              min={1}
              max={120}
            />
          </Field>
        </motion.div>

        {/* Gender */}
        <motion.div variants={fadeUp} className="space-y-1.5">
          <label className="block text-sm font-medium text-dark">
            Gender <span className="text-red-500">*</span>
          </label>
          <div className="flex flex-wrap gap-3">
            {['Male', 'Female', 'Other'].map(g => (
              <label
                key={g}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border cursor-pointer transition-all text-sm font-medium ${
                  form.gender === g
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="gender"
                  value={g}
                  checked={form.gender === g}
                  onChange={set('gender')}
                  className="accent-primary-600"
                />
                {g}
              </label>
            ))}
          </div>
          {errors.gender && (
            <p className="flex items-center gap-1.5 text-red-500 text-xs">
              <AlertCircle size={11} />{errors.gender}
            </p>
          )}
        </motion.div>

        {/* Date */}
        <motion.div variants={fadeUp}>
          <Field label="Preferred Date" icon={Calendar} error={errors.date} required>
            <input
              type="date"
              value={form.date}
              onChange={set('date')}
              min={today()}
              className={inputCls('date')}
            />
          </Field>
        </motion.div>

        {/* Time slot */}
        <motion.div variants={fadeUp} className="space-y-1.5">
          <label className="block text-sm font-medium text-dark">
            Preferred Time Slot <span className="text-red-500">*</span>
          </label>
          {TIME_SLOTS.map(({ label, slots }) => (
            <div key={label} className="mb-3">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">{label}</p>
              <div className="flex flex-wrap gap-2">
                {slots.map(slot => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => { setForm(f => ({ ...f, timeSlot: slot })); if (errors.timeSlot) setErrors(er => ({ ...er, timeSlot: '' })) }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                      form.timeSlot === slot
                        ? 'bg-primary-600 text-white border-primary-600 shadow-glow'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-primary-300 hover:text-primary-600'
                    }`}
                    aria-pressed={form.timeSlot === slot}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          ))}
          {errors.timeSlot && (
            <p className="flex items-center gap-1.5 text-red-500 text-xs">
              <AlertCircle size={11} />{errors.timeSlot}
            </p>
          )}
        </motion.div>

        {/* Message */}
        <motion.div variants={fadeUp}>
          <Field label="Additional Notes" icon={MessageSquare} error={errors.message}>
            <textarea
              placeholder="Describe your symptoms or any specific concerns..."
              value={form.message}
              onChange={set('message')}
              rows={4}
              className={`${inputCls('message')} resize-none pt-3 leading-relaxed`}
            />
          </Field>
        </motion.div>

        {/* Submit */}
        <motion.div variants={fadeUp}>
          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-4 text-base disabled:opacity-70 disabled:cursor-not-allowed disabled:translate-y-0 disabled:shadow-none"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Submitting Request…
              </>
            ) : (
              <>
                <Calendar size={18} />
                Confirm Appointment
              </>
            )}
          </button>
          <p className="text-center text-xs text-slate-400 mt-3">
            We'll confirm your appointment via call within 24 hours.
          </p>
        </motion.div>
      </motion.form>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </>
  )
}
