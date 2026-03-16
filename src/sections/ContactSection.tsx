import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi'
import SectionHeader from '../components/SectionHeader'
import { fadeInUp } from '../animations/motionPresets'
import ContactForm from '../components/ContactForm'

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding section-max-width">
      <SectionHeader
        eyebrow="Contact"
        title="Let’s build something"
        subtitle="Whether it’s an internship, side project, or collaboration, feel free to reach out."
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1.5fr)]">
        <ContactForm />

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          className="glass-panel flex flex-col justify-between rounded-3xl p-5 sm:p-6"
        >
          <div className="space-y-4 text-sm text-slate-300">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-purple-400">
                Direct contact
              </p>
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-2">
                  <FiMail className="text-slate-200" />
                  <a
                  href="mailto:uabhinav450@gmail.com"
                    className="animated-underline text-slate-100"
                  >
                    uabhinav450@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <FiPhone className="text-slate-200" />
                  <span>+91 7068103323</span>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-purple-400">
                Socials
              </p>
              <div className="mt-3 flex flex-wrap gap-3 text-xs">
                <a
                  href="https://github.com/abhinav6099"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="badge"
                >
                  <FiGithub />
                  <span>@abhinav6099</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/abhinav-upadhyay-5485772a2"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="badge"
                >
                  <FiLinkedin />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ContactSection

