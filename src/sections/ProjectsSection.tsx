import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import { staggerContainer } from '../animations/motionPresets'
import ProjectCard, { type Project } from '../components/ProjectCard'

const projects: Project[] = [
  {
    title: 'Real-Time Chat Application',
    description:
      'Low-latency Java chat app using socket programming. Focused on concurrency, connection management, and clean abstractions.',
    tech: ['Java', 'Socket Programming', 'Multithreading'],
    github: 'https://github.com/abhinav6099/Chatting-Application',
  },
  {
    title: 'Quiz Application with Timer & 50/50 Lifeline',
    description:
      'Desktop quiz app built with Java Swing featuring countdown timers, question navigation, and lifelines.',
    tech: ['Java', 'Swing', 'Object-Oriented Design'],
    github: 'https://github.com/abhinav6099/Quiz-Application.git',
  },
  {
    title: 'Ticket Booking Application Backend',
    description:
      'Backend system for ticket booking with secure authentication, seat availability checks, and a scalable, layered architecture.',
    tech: ['Java', 'Spring Boot', 'REST APIs', 'MySQL'],
    github: 'https://github.com/abhinav6099/ticket-booking.git',
  },
  {
    title: 'Content Management System',
    description:
      'Backend service for managing departments and employees, designed with REST APIs and proper layering.',
    tech: ['Java', 'Spring Boot', 'REST', 'SQL'],
    github: 'https://github.com/abhinav6099/CMSAIML.git',
  },
]

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding section-max-width">
      <SectionHeader
        eyebrow="Projects"
        title="Things I've built"
        subtitle="Practical projects that reflect my interest in backend systems, Java, and clean user experiences."
      />

      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="grid gap-4 md:grid-cols-2"
      >
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </motion.div>
    </section>
  )
}

export default ProjectsSection

