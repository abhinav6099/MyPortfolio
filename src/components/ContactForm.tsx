import type { FormEvent } from 'react'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { fadeInUp } from '../animations/motionPresets'

/**
 * EMAILJS SETUP INSTRUCTIONS:
 *
 * 1. Go to https://www.emailjs.com/ and create a free account
 * 2. Create an email service (Gmail, Outlook, etc.)
 * 3. Create an email template with these variables:
 *    - {{from_name}} - Sender's name
 *    - {{from_email}} - Sender's email
 *    - {{message}} - Message content
 *    - {{to_email}} - Your email (uabhinav450@gmail.com)
 * 4. Replace the placeholder values below with your actual EmailJS credentials:
 *    - Service ID: Get from Email Services section
 *    - Template ID: Get from Email Templates section
 *    - Public Key: Get from Account > General
 */

interface FormState {
  name: string
  email: string
  message: string
}

const initialState: FormState = {
  name: '',
  email: '',
  message: '',
}

const ContactForm = () => {
  const [values, setValues] = useState<FormState>(initialState)
  const [errors, setErrors] = useState<Partial<FormState>>({})
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    // Initialize EmailJS with your public key
    emailjs.init('your_public_key')
  }, [])

  const validate = (): boolean => {
    const nextErrors: Partial<FormState> = {}
    if (!values.name.trim()) nextErrors.name = 'Name is required.'
    if (!values.email.trim()) {
      nextErrors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!values.message.trim()) nextErrors.message = 'Message is required.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    setErrors({})

    try {
      // EmailJS configuration - you'll need to replace these with your actual values
      const serviceId = 'your_service_id'
      const templateId = 'your_template_id'

      const templateParams = {
        from_name: values.name,
        from_email: values.email,
        message: values.message,
        to_email: 'uabhinav450@gmail.com', // Your email address
      }

      await emailjs.send(serviceId, templateId, templateParams)

      setSubmitted(true)
      setValues(initialState)
      setTimeout(() => setSubmitted(false), 5000)
    } catch (error) {
      console.error('Email send failed:', error)
      setErrors({ message: 'Failed to send message. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <motion.form
      variants={fadeInUp}
      onSubmit={onSubmit}
      noValidate
      className="glass-panel card-hover space-y-4 rounded-3xl p-5 sm:p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, name: e.target.value }))
            }
            className="mt-1.5 w-full rounded-2xl border border-slate-200 dark:border-white/10
                       bg-white dark:bg-white/5 px-3 py-2 text-sm text-slate-900 dark:text-slate-50
                       outline-none ring-0 transition focus:border-purple-400/70
                       focus:bg-slate-50 dark:focus:bg-slate-900/70"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" className="mt-1 text-xs text-red-500 dark:text-rose-400">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, email: e.target.value }))
            }
            className="mt-1.5 w-full rounded-2xl border border-slate-200 dark:border-white/10
                       bg-white dark:bg-white/5 px-3 py-2 text-sm text-slate-900 dark:text-slate-50
                       outline-none ring-0 transition focus:border-purple-400/70
                       focus:bg-slate-50 dark:focus:bg-slate-900/70"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-xs text-red-500 dark:text-rose-400">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-medium text-slate-700 dark:text-slate-300"
        >
          Project details
        </label>
        <textarea
          id="message"
          rows={4}
          value={values.message}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, message: e.target.value }))
          }
          className="mt-1.5 w-full rounded-2xl border border-slate-200 dark:border-white/10
                     bg-white dark:bg-white/5 px-3 py-2 text-sm text-slate-900 dark:text-slate-50
                     outline-none ring-0 transition focus:border-purple-400/70
                     focus:bg-slate-50 dark:focus:bg-slate-900/70"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && (
          <p id="message-error" className="mt-1 text-xs text-red-500 dark:text-rose-400">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
        {submitted && (
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs text-green-600 dark:text-emerald-300"
          >
            Message sent successfully! I'll get back to you soon.
          </motion.p>
        )}
      </div>
    </motion.form>
  )
}

export default ContactForm

